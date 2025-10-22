import { Injectable, signal, computed } from '@angular/core';
import { TestimonialEntity } from '../entities';

@Injectable({
  providedIn: 'root'
})
export class GetTestimonialsUseCase {
  // Angular 20: Signals estables
  private readonly testimonialsSignal = signal<TestimonialEntity[]>([
    {
      id: '1',
      name: 'Moni',
      message: 'Me encantó el curso!!!. \nSalgo súper empoderada. \nDe verdad lo recomiendo muchísimo, no te lo puedes perder!',
      rating: 5,
      isVisible: true,
      order: 1,
      createdAt: new Date('2024-10-01')
    },
    {
      id: '2',
      name: 'Erika',
      message: 'Me ayudó mucho a descubrir que hay más formas de soltar mi cuerpo. A pensar fuera de la "caja", a normalizar cosas y a poder como compartir experiencias o como cosas que muchas veces oprimimos las mujeres.\n\nMe gustó la normalidad con la que se trató, sin penas sin tabúes.',
      rating: 5,
      isVisible: true,
      order: 2,
      createdAt: new Date('2024-10-02')
    },
    {
      id: '3',
      name: 'Andrea',
      message: 'Este curso supero mis expectativas , te ayuda a algo que jamás había hecho como lo es reconectar con tu cuerpo, despertar tu energía sexual y potenciar tu placer desde una conciencia más profunda. Te enseñan una combinación poderosa de posiciones conscientes, respiraciones tántricas y ejercicios de Kegel, aprendes como activar y canalizar tu energía sexual femenina no solo para el placer, sino también para la sanación, el empoderamiento y el bienestar de tu cuerpo. Lo recomiendo 100% para mujeres de todas las edades .',
      rating: 5,
      isVisible: true,
      order: 3,
      createdAt: new Date('2024-10-03')
    },
    {
      id: '4',
      name: 'Carmen',
      message: 'Tengo 67 años, tomé el taller presencial y nunca me imaginé que lo iba a disfrutar tanto! \nMe encantó porque puede descubrirme y experimentar mi fuerza que tenía dormida. Me descubrí haciendo nuevas cosas que nunca imaginé y conectando con temas que tenía en el inconsciente y que brotaron de manera natural.',
      rating: 5,
      isVisible: true,
      order: 4,
      createdAt: new Date('2024-10-04')
    },
    {
      id: '5',
      name: 'Sofi',
      message: 'Me encantó ! ❤️❤️❤️\nClaro que fue un curso súper potente y me gustó todo!!! \nOjalá en un futuro pongan clases fijas de esto!!',
      rating: 5,
      isVisible: true,
      order: 5,
      createdAt: new Date('2024-10-05')
    }
  ]);

  // Angular 20: Computed signals
  readonly visibleTestimonials = computed(() => 
    this.testimonialsSignal()
      .filter(t => t.isVisible)
      .sort((a, b) => a.order - b.order)
  );

  readonly testimonialCount = computed(() => 
    this.visibleTestimonials().length
  );

  readonly averageRating = computed(() => {
    const testimonials = this.visibleTestimonials();
    if (testimonials.length === 0) return 0;
    
    const totalRating = testimonials.reduce((sum, t) => sum + (t.rating || 0), 0);
    return Math.round((totalRating / testimonials.length) * 10) / 10;
  });

  getTestimonials() {
    return this.visibleTestimonials;
  }

  getTestimonialById(id: string) {
    return computed(() => 
      this.testimonialsSignal().find(t => t.id === id) || null
    );
  }

  addTestimonial(testimonial: Omit<TestimonialEntity, 'id' | 'createdAt'>) {
    const newTestimonial: TestimonialEntity = {
      ...testimonial,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date()
    };

    this.testimonialsSignal.update(testimonials => [...testimonials, newTestimonial]);
  }

  updateTestimonialVisibility(id: string, isVisible: boolean) {
    this.testimonialsSignal.update(testimonials =>
      testimonials.map(t => t.id === id ? { ...t, isVisible } : t)
    );
  }
}
