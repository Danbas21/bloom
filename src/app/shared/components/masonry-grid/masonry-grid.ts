// ===== src/app/shared/components/ui/photo-carousel/photo-carousel.ts (CORREGIDO) =====
import { Component, Input, signal, effect, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  aspectRatio?: number; // width/height ratio
}

@Component({
  selector: 'bloom-photo-carousel',
  standalone: true,
  imports: [CommonModule], templateUrl: './masonry-grid.html',
  styleUrl: './masonry-grid.css'
})
export class PhotoCarouselComponent implements OnDestroy {
  @Input() photoItems: PhotoItem[] = [];
  @Input() autoScrollEnabled: boolean = true;
  @Input() scrollSpeed: number = 20000;
  @Input() itemsPerSection: number = 3;

  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLElement>;

  // Angular 20: Signals for reactive state
  private readonly scrollPositionSignal = signal(0);
  private readonly currentSectionSignal = signal(0);
  private readonly isPausedSignal = signal(false);
  private readonly isTransitioningSignal = signal(false);
  private readonly isLoadingSignal = signal(false);
  private readonly navigationDotsSignal = signal<number[]>([]);

  // Readonly signals
  readonly scrollPosition = this.scrollPositionSignal.asReadonly();
  readonly currentSection = this.currentSectionSignal.asReadonly();
  readonly isPaused = this.isPausedSignal.asReadonly();
  readonly isTransitioning = this.isTransitioningSignal.asReadonly();
  readonly isLoading = this.isLoadingSignal.asReadonly();
  readonly navigationDots = this.navigationDotsSignal.asReadonly();

  private autoScrollInterval?: number;
  private scrollStep = 1;

  constructor() {
    // Initialize auto-scroll
    effect(() => {
      if (this.autoScrollEnabled && !this.isPaused()) {
        this.startAutoScroll();
      } else {
        this.stopAutoScroll();
      }
    });

    // Calculate navigation dots
    effect(() => {
      const sections = Math.ceil(this.photoItems.length / this.itemsPerSection);
      this.navigationDotsSignal.set(Array(sections).fill(0));
    });
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  private startAutoScroll(): void {
    this.stopAutoScroll();
    
    if (typeof window !== 'undefined' && window.innerWidth < 1200) {
      this.autoScrollInterval = window.setInterval(() => {
        this.updateScrollPosition();
      }, 50);
    }
  }

  private stopAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = undefined;
    }
  }

  private updateScrollPosition(): void {
    const containerWidth = this.scrollContainer?.nativeElement?.offsetWidth || 0;
    const itemWidth = 250 + 16;
    const totalWidth = this.photoItems.length * itemWidth;
    const maxScroll = totalWidth - containerWidth;

    let newPosition = this.scrollPosition() - this.scrollStep;

    if (newPosition <= -maxScroll) {
      newPosition = 0;
      this.currentSectionSignal.set(0);
    } else {
      const section = Math.floor(Math.abs(newPosition) / (itemWidth * this.itemsPerSection));
      this.currentSectionSignal.set(section);
    }

    this.scrollPositionSignal.set(newPosition);
  }

  pauseAutoScroll(): void {
    this.isPausedSignal.set(true);
  }

  resumeAutoScroll(): void {
    this.isPausedSignal.set(false);
  }

  goToSection(sectionIndex: number): void {
    const itemWidth = 250 + 16;
    const newPosition = -(sectionIndex * itemWidth * this.itemsPerSection);
    
    this.isTransitioningSignal.set(true);
    this.scrollPositionSignal.set(newPosition);
    this.currentSectionSignal.set(sectionIndex);

    setTimeout(() => {
      this.isTransitioningSignal.set(false);
    }, 500);
  }

  onPhotoClick(photo: PhotoItem): void {
    console.log('Photo clicked:', photo);
  }

  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.removeAttribute('data-error');
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.setAttribute('data-error', 'true');
    img.alt = 'Error al cargar imagen';
  }

  getGridSpan(photo: PhotoItem): number {
    const aspectRatio = photo.aspectRatio || 1;
    const baseSpan = 20;
    
    if (aspectRatio > 1.5) {
      return Math.floor(baseSpan * 0.8);
    } else if (aspectRatio < 0.7) {
      return Math.floor(baseSpan * 1.4);
    } else {
      return baseSpan;
    }
  }
}
