// ===== src/app/features/landing/components/testimonials-carousel/testimonials-carousel.ts =====
// import { Component, signal, computed } from '@angular/core';
// import { CommonModule } from '@angular/common';

// interface TestimonialData {
//   id: string;
//   name: string;
//   message: string;
//   rating: number;
// }

// @Component({
//   selector: 'bloom-testimonials-carousel',
//   standalone: true,
//   imports: [CommonModule],
//   template: `
//     <section class="testimonials-section">
//       <div class="container">
//         <div class="section-header">
//           <h2 class="section-title">
//             Lo que nuestras participantes dicen
//           </h2>
//           <div class="section-subtitle">
//             <div class="rating-display">
//               <div class="stars">
//                 @for (star of stars(); track $index) {
//                   <span class="star">⭐</span>
//                 }
//               </div>
//               <span class="rating-text">
//                 {{ averageRating() }}/5 - {{ testimonialCount() }} testimonios
//               </span>
//             </div>
//           </div>
//         </div>

//         <div class="carousel-container">
//           <div class="carousel-track" 
//                [style.transform]="'translateX(' + (-currentIndex() * (100 / visibleCards())) + '%)'">
//             @for (testimonial of testimonials(); track testimonial.id) {
//               <div class="testimonial-card">
//                 <div class="testimonial-content">
//                   <div class="testimonial-text">
//                     "{{ testimonial.message }}"
//                   </div>
//                   <div class="testimonial-author">
//                     <div class="author-info">
//                       <h4 class="author-name">{{ testimonial.name }}</h4>
//                       <div class="author-rating">
//                         @for (star of getStarsArray(testimonial.rating); track $index) {
//                           <span class="star">⭐</span>
//                         }
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             }
//           </div>

//           <!-- Navigation -->
//           <div class="carousel-navigation">
//             <button 
//               class="nav-button prev"
//               (click)="previousSlide()"
//               [disabled]="currentIndex() === 0"
//             >
//               ←
//             </button>
            
//             <div class="dots-container">
//               @for (dot of dotsArray(); track $index) {
//                 <button 
//                   class="dot"
//                   [class.active]="$index === currentIndex()"
//                   (click)="goToSlide($index)"
//                 ></button>
//               }
//             </div>
            
//             <button 
//               class="nav-button next"
//               (click)="nextSlide()"
//               [disabled]="currentIndex() >= maxIndex()"
//             >
//               →
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   `,
//   styles: [`
//     .testimonials-section {
//       padding: 6rem 0;
//       background: linear-gradient(135deg, 
//         rgba(46, 248, 160, 0.05) 0%, 
//         rgba(1, 196, 231, 0.05) 100%);
//     }

//     .container {
//       max-width: 1200px;
//       margin: 0 auto;
//       padding: 0 1rem;
//     }

//     .section-header {
//       text-align: center;
//       margin-bottom: 4rem;
//     }

//     .section-title {
//       font-size: 2.5rem;
//       font-weight: 700;
//       color: white;
//       margin-bottom: 1rem;
//       font-family: 'Poppins', sans-serif;
//     }

//     .rating-display {
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       gap: 1rem;
//       flex-wrap: wrap;
//     }

//     .stars {
//       display: flex;
//       gap: 0.25rem;
//     }

//     .star {
//       font-size: 1.2rem;
//       filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.3));
//     }

//     .rating-text {
//       color: #2ef8a0;
//       font-weight: 600;
//       font-size: 1.1rem;
//     }

//     .carousel-container {
//       position: relative;
//       overflow: hidden;
//       margin-bottom: 2rem;
//     }

//     .carousel-track {
//       display: flex;
//       transition: transform 0.5s ease-out;
//       gap: 2rem;
//     }

//     .testimonial-card {
//       flex: 0 0 calc(100% / 3);
//       min-height: 300px;
//       padding: 1rem;
//     }

//     @media (max-width: 1024px) {
//       .testimonial-card {
//         flex: 0 0 calc(100% / 2);
//       }
//     }

//     @media (max-width: 768px) {
//       .testimonial-card {
//         flex: 0 0 100%;
//       }
//     }

//     .testimonial-content {
//       background: linear-gradient(135deg, 
//         rgba(255, 255, 255, 0.08) 0%, 
//         rgba(255, 255, 255, 0.04) 100%);
//       backdrop-filter: blur(20px);
//       border: 1px solid rgba(255, 255, 255, 0.1);
//       border-radius: 1rem;
//       padding: 2rem;
//       height: 100%;
//       display: flex;
//       flex-direction: column;
//       justify-content: space-between;
//       transition: all 0.3s ease;
//     }

//     .testimonial-content:hover {
//       transform: translateY(-5px);
//       border-color: #c501e2;
//       box-shadow: 0 10px 40px rgba(196, 1, 226, 0.2);
//     }

//     .testimonial-text {
//       font-size: 1rem;
//       line-height: 1.6;
//       color: rgba(255, 255, 255, 0.9);
//       margin-bottom: 1.5rem;
//       font-style: italic;
//     }

//     .testimonial-author {
//       border-top: 1px solid rgba(255, 255, 255, 0.1);
//       padding-top: 1rem;
//     }

//     .author-info {
//       display: flex;
//       justify-content: space-between;
//       align-items: center;
//     }

//     .author-name {
//       font-size: 1.1rem;
//       font-weight: 600;
//       color: #01c4e7;
//       margin: 0;
//     }

//     .author-rating {
//       display: flex;
//       gap: 0.2rem;
//     }

//     .author-rating .star {
//       font-size: 1rem;
//     }

//     .carousel-navigation {
//       display: flex;
//       justify-content: center;
//       align-items: center;
//       gap: 2rem;
//       margin-top: 2rem;
//     }

//     .nav-button {
//       background: rgba(255, 255, 255, 0.1);
//       border: 1px solid rgba(255, 255, 255, 0.2);
//       color: white;
//       width: 50px;
//       height: 50px;
//       border-radius: 50%;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       cursor: pointer;
//       transition: all 0.3s ease;
//       font-size: 1.2rem;
//     }

//     .nav-button:hover:not(:disabled) {
//       background: #c501e2;
//       border-color: #c501e2;
//       transform: scale(1.1);
//     }

//     .nav-button:disabled {
//       opacity: 0.3;
//       cursor: not-allowed;
//     }

//     .dots-container {
//       display: flex;
//       gap: 0.5rem;
//     }

//     .dot {
//       width: 12px;
//       height: 12px;
//       border-radius: 50%;
//       border: none;
//       background: rgba(255, 255, 255, 0.3);
//       cursor: pointer;
//       transition: all 0.3s ease;
//     }

//     .dot.active {
//       background: #f82d97;
//       transform: scale(1.2);
//     }

//     @media (max-width: 768px) {
//       .section-title {
//         font-size: 2rem;
//       }
      
//       .carousel-track {
//         gap: 1rem;
//       }
      
//       .testimonial-card {
//         padding: 0.5rem;
//       }
      
//       .testimonial-content {
//         padding: 1.5rem;
//       }
//     }
//   `]
// })
// export class TestimonialsCarouselComponent {
//   // Angular 20: Signals for reactive state
//   private readonly currentIndexSignal = signal(0);
//   private readonly visibleCardsSignal = signal(3);

//   readonly currentIndex = this.currentIndexSignal.asReadonly();
//   readonly visibleCards = this.visibleCardsSignal.asReadonly();

//   // Testimonials data hardcoded
//   readonly testimonials = signal<TestimonialData[]>([
//     {
//       id: '1',
//       name: 'Moni',
//       message: 'Me encantó el curso!!!. Salgo súper empoderada. De verdad lo recomiendo muchísimo, no te lo puedes perder!',
//       rating: 5
//     },
//     {
//       id: '2',
//       name: 'Erika',
//       message: 'Me ayudó mucho a descubrir que hay más formas de soltar mi cuerpo. A pensar fuera de la "caja", a normalizar cosas y a poder como compartir experiencias o como cosas que muchas veces oprimimos las mujeres. Me gustó la normalidad con la que se trató, sin penas sin tabúes.',
//       rating: 5
//     },
//     {
//       id: '3',
//       name: 'Andrea',
//       message: 'Este curso supero mis expectativas, te ayuda a algo que jamás había hecho como lo es reconectar con tu cuerpo, despertar tu energía sexual y potenciar tu placer desde una conciencia más profunda. Te enseñan una combinación poderosa de posiciones conscientes, respiraciones tántricas y ejercicios de Kegel. Lo recomiendo 100% para mujeres de todas las edades.',
//       rating: 5
//     },
//     {
//       id: '4',
//       name: 'Carmen',
//       message: 'Tengo 67 años, tomé el taller presencial y nunca me imaginé que lo iba a disfrutar tanto! Me encantó porque puede descubrirme y experimentar mi fuerza que tenía dormida. Me descubrí haciendo nuevas cosas que nunca imaginé y conectando con temas que tenía en el inconsciente y que brotaron de manera natural.',
//       rating: 5
//     },
//     {
//       id: '5',
//       name: 'Sofi',
//       message: 'Me encantó ! ❤️❤️❤️ Claro que fue un curso súper potente y me gustó todo!!! Ojalá en un futuro pongan clases fijas de esto!!',
//       rating: 5
//     }
//   ]);

//   // Computed signals
//   readonly maxIndex = computed(() => 
//     Math.max(0, this.testimonials().length - this.visibleCards())
//   );

//   readonly dotsArray = computed(() => 
//     Array(this.maxIndex() + 1).fill(0)
//   );

//   readonly testimonialCount = computed(() => 
//     this.testimonials().length
//   );

//   readonly averageRating = computed(() => 5.0); // Todos tienen 5 estrellas

//   readonly stars = computed(() => 
//     Array(5).fill(0) // 5 estrellas
//   );

//   constructor() {
//     // Auto-advance carousel
//     setInterval(() => {
//       if (this.currentIndex() >= this.maxIndex()) {
//         this.currentIndexSignal.set(0);
//       } else {
//         this.nextSlide();
//       }
//     }, 5000);

//     // Responsive handling
//     if (typeof window !== 'undefined') {
//       this.updateVisibleCards();
//       window.addEventListener('resize', () => this.updateVisibleCards());
//     }
//   }

//   private updateVisibleCards(): void {
//     if (window.innerWidth <= 768) {
//       this.visibleCardsSignal.set(1);
//     } else if (window.innerWidth <= 1024) {
//       this.visibleCardsSignal.set(2);
//     } else {
//       this.visibleCardsSignal.set(3);
//     }
//   }

//   nextSlide(): void {
//     if (this.currentIndex() < this.maxIndex()) {
//       this.currentIndexSignal.update(index => index + 1);
//     }
//   }

//   previousSlide(): void {
//     if (this.currentIndex() > 0) {
//       this.currentIndexSignal.update(index => index - 1);
//     }
//   }

//   goToSlide(index: number): void {
//     if (index >= 0 && index <= this.maxIndex()) {
//       this.currentIndexSignal.set(index);
//     }
//   }

//   getStarsArray(rating: number): number[] {
//     return Array(Math.floor(rating)).fill(0);
//   }
// }




import { Component, signal, computed, inject, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StarsPipe, TruncatePipe } from '@shared/pipes';

@Component({
  selector: 'bloom-testimonials-carousel',
  standalone: true,
  imports: [CommonModule, StarsPipe, TruncatePipe],
  templateUrl: './testimonials-carousel.html',
  styleUrl: './testimonials-carousel.css',
  changeDetection: ChangeDetectionStrategy.OnPush // Optimización crucial
})
export class TestimonialsCarouselComponent implements OnInit {
  // Signals optimizados
  protected readonly currentIndex = signal(0);
  protected readonly visibleCards = signal(3);
  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);
  protected readonly testimonials = signal([
    {
      id: '1',
      name: 'Moni',
      message: 'Me encantó el curso!!!. Salgo súper empoderada. De verdad lo recomiendo muchísimo, no te lo puedes perder!',
      rating: 5,
      isVisible: true,
      createdAt: new Date('2024-10-01')
    },
    {
      id: '2', 
      name: 'Erika',
      message: 'Me ayudó mucho a descubrir que hay más formas de soltar mi cuerpo. A pensar fuera de la "caja", a normalizar cosas y a poder como compartir experiencias o como cosas que muchas veces oprimimos las mujeres. Me gustó la normalidad con la que se trató, sin penas sin tabúes.',
      rating: 5,
      isVisible: true,
      createdAt: new Date('2024-10-02')
    },
   {
      id: '3',
      name: 'Andrea',
      message: 'Este curso supero mis expectativas, te ayuda a algo que jamás había hecho como lo es reconectar con tu cuerpo, despertar tu energía sexual y potenciar tu placer desde una conciencia más profunda. Te enseñan una combinación poderosa de posiciones conscientes, respiraciones tántricas y ejercicios de Kegel. Lo recomiendo 100% para mujeres de todas las edades.',
      rating: 5,
      isVisible: true,
      createdAt: new Date('2024-10-02')
    },
    {
      id: '4',
      name: 'Carmen',
      message: 'Tengo 67 años, tomé el taller presencial y nunca me imaginé que lo iba a disfrutar tanto! Me encantó porque puede descubrirme y experimentar mi fuerza que tenía dormida. Me descubrí haciendo nuevas cosas que nunca imaginé y conectando con temas que tenía en el inconsciente y que brotaron de manera natural.',
      rating: 5,
      isVisible: true,
      createdAt: new Date('2024-10-02')
    },
    {
      id: '5',
      name: 'Sofi',
      message: 'Me encantó ! ❤️❤️❤️ Claro que fue un curso súper potente y me gustó todo!!! Ojalá en un futuro pongan clases fijas de esto!!',
      rating: 5,
      isVisible: true,
      createdAt: new Date('2024-10-02')
    }
  ]);


   protected readonly visibleTestimonials = computed(() => 
    this.testimonials()
      .filter(t => t.isVisible)
      .sort((a, b) => {
        const aTime = a.createdAt ? a.createdAt.getTime() : 0;
        const bTime = b.createdAt ? b.createdAt.getTime() : 0;
        return aTime - bTime;
      })
  );

  protected readonly maxIndex = computed(() => 
    Math.max(0, this.visibleTestimonials().length - this.visibleCards())
  );

  protected readonly dotsArray = computed(() => 
    Array(Math.min(this.visibleTestimonials().length, this.maxIndex() + 1)).fill(0)
  );

  protected readonly testimonialCount = computed(() => 
    this.visibleTestimonials().length
  );

  protected readonly averageRating = computed(() => {
    const testimonials = this.visibleTestimonials();
    if (testimonials.length === 0) return 0;
    
    const totalRating = testimonials.reduce((sum, t) => sum + t.rating, 0);
    return Math.round((totalRating / testimonials.length) * 10) / 10;
  });

  ngOnInit(): void {
    // Simular carga de datos
    setTimeout(() => {
      this.isLoading.set(false);
    }, 1000);
    
    this.setupResponsiveCards();
    this.setupAutoAdvance();
  }

  private setupResponsiveCards(): void {
    if (typeof window === 'undefined') return;
    
    const updateCards = () => {
      if (window.innerWidth <= 768) {
        this.visibleCards.set(1);
      } else if (window.innerWidth <= 1024) {
        this.visibleCards.set(2);
      } else {
        this.visibleCards.set(3);
      }
    };

    updateCards();
    window.addEventListener('resize', updateCards, { passive: true });
  }

  private setupAutoAdvance(): void {
    setInterval(() => {
      if (this.currentIndex() >= this.maxIndex()) {
        this.currentIndex.set(0);
      } else {
        this.nextSlide();
      }
    }, 5000);
  }

  protected nextSlide(): void {
    const current = this.currentIndex();
    const max = this.maxIndex();
    if (current < max) {
      this.currentIndex.set(current + 1);
    }
  }

  protected previousSlide(): void {
    const current = this.currentIndex();
    if (current > 0) {
      this.currentIndex.set(current - 1);
    }
  }

  protected goToSlide(index: number): void {
    if (index >= 0 && index <= this.maxIndex()) {
      this.currentIndex.set(index);
    }
  }

  protected retryLoadTestimonials(): void {
    this.hasError.set(false);
    this.isLoading.set(true);
    
    setTimeout(() => {
      this.isLoading.set(false);
    }, 1000);
  }

  protected trackByTestimonial(index: number, item: any): string {
    return item.id;
  }
}
