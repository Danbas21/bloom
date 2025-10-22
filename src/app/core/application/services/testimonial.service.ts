// ===== src/app/core/application/services/testimonial.service.ts =====
import { Injectable, inject } from '@angular/core';
import { GetTestimonialsUseCase } from '@core/domain';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private readonly getTestimonialsUseCase = inject(GetTestimonialsUseCase);

  readonly testimonials = this.getTestimonialsUseCase.getTestimonials();
  readonly testimonialCount = this.getTestimonialsUseCase.testimonialCount;
  readonly averageRating = this.getTestimonialsUseCase.averageRating;

  getTestimonialById(id: string) {
    return this.getTestimonialsUseCase.getTestimonialById(id);
  }

  addTestimonial(testimonial: any) {
    return this.getTestimonialsUseCase.addTestimonial(testimonial);
  }

  updateVisibility(id: string, isVisible: boolean) {
    return this.getTestimonialsUseCase.updateTestimonialVisibility(id, isVisible);
  }
}
