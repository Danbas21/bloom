import { Directive, ElementRef, Input, OnInit, OnDestroy, inject } from '@angular/core';
import { AnimationHelpers } from '@shared/utils';

@Directive({
  selector: '[bloomScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef);
  private observer?: IntersectionObserver;

  @Input() bloomScrollReveal: string = 'fadeIn';
  @Input() delay: number = 0;

  ngOnInit() {
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private setupIntersectionObserver() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement();
          this.observer?.unobserve(entry.target);
        }
      });
    }, AnimationHelpers.intersectionObserverOptions);

    this.observer.observe(this.elementRef.nativeElement);
  }

  private animateElement() {
    const element = this.elementRef.nativeElement;
    
    setTimeout(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
      element.classList.add(`animate-${this.bloomScrollReveal}`);
    }, this.delay);
  }
}