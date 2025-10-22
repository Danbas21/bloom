import { Directive, ElementRef, Input, OnInit, OnDestroy, inject } from '@angular/core';

@Directive({
  selector: '[bloomParallax]',
  standalone: true
})
export class ParallaxDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef);
  private scrollListener?: () => void;

  @Input() bloomParallax: number = 0.5; // Velocidad del parallax

  ngOnInit() {
    this.setupParallax();
  }

  ngOnDestroy() {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  private setupParallax() {
    this.scrollListener = () => {
      const scrolled = window.pageYOffset;
      const element = this.elementRef.nativeElement;
      const rect = element.getBoundingClientRect();
      
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        const yPos = -(scrolled * this.bloomParallax);
        element.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }
}