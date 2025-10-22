

import { Component, signal, computed, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent} from '@shared/components';
import { OptimizedVideo, VideoConfig , VideoState} from "@shared/components/optimized-video/optimized-video";

@Component({
  selector: 'bloom-hero-banner',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, NgOptimizedImage],
  templateUrl: './hero-banner.html',
  styleUrl: './hero-banner.css'

  
})
export class HeroBannerComponent {

  // Angular Signals para estado reactivo
  protected readonly isVideoLoaded = signal(false);
  protected readonly isVideoPlaying = signal(false);
  protected readonly currentFloatingIndex = signal(0);
  
  // Computed signals para elementos flotantes
  // protected readonly floatingElements = signal([
  //   { id: 1, icon: '🌸', x: 10, y: 20, delay: '0s' },
  //   { id: 2, icon: '✨', x: 85, y: 15, delay: '2s' },
  //   { id: 3, icon: '🔥', x: 15, y: 70, delay: '4s' },
  //   { id: 4, icon: '💫', x: 90, y: 80, delay: '1s' },
  //   { id: 5, icon: '🌺', x: 50, y: 10, delay: '3s' },
  //   { id: 6, icon: '⭐', x: 20, y: 40, delay: '5s' }
  // ]);

  // protected readonly visibleElements = computed(() => 
  //   this.floatingElements().slice(0, this.currentFloatingIndex() + 1)
  // );

  protected readonly heroTitle = computed(() => ({
    main: 'CONECTA CON TU',
    highlight1: 'ENERGÍA SEXUAL',
    conjunction: 'Y LIBERA TU',
    highlight2: 'PODER INTERIOR'
  }));

  protected readonly ctaConfig = computed(() => ({
    text: '22 y 23 NOVIEMBRE / RESERVAR AHORA',
    
    isActive: true
  }));

  constructor() {
    // Effect para animación progresiva de elementos
    // effect(() => {
    //   const timer = setInterval(() => {
    //     this.currentFloatingIndex.update(current => {
    //       const maxIndex = this.floatingElements().length - 1;
    //       return current >= maxIndex ? 0 : current + 1;
    //     });
    //   }, 800);

    //   return () => clearInterval(timer);
    // });
  }

  protected onVideoLoaded(): void {
    this.isVideoLoaded.set(true);
  }

  protected onVideoPlay(): void {
    this.isVideoPlaying.set(true);
  }

  protected onVideoError(): void {
    this.isVideoLoaded.set(false);
  }

  protected scrollToReservation(): void {
    const element = document.getElementById('reservar');
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}
