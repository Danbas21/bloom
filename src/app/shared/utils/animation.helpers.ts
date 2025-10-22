// ===== src/app/shared/utils/animation.helpers.ts =====
export class AnimationHelpers {
  static fadeIn(duration: number = 300) {
    return `fadeIn ${duration}ms ease-out`;
  }

  static slideUp(duration: number = 500) {
    return `slideInUp ${duration}ms ease-out`;
  }

  static slideInFromLeft(duration: number = 500) {
    return `slideInLeft ${duration}ms ease-out`;
  }

  static slideInFromRight(duration: number = 500) {
    return `slideInRight ${duration}ms ease-out`;
  }

  static pulse(duration: number = 2000) {
    return `pulse ${duration}ms infinite`;
  }

  static createStaggerDelay(index: number, baseDelay: number = 100): string {
    return `${baseDelay * index}ms`;
  }

  static intersectionObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
}
