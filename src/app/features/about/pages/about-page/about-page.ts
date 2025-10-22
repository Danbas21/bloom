// ===== src/app/features/about/pages/about-page/about-page.ts (CORREGIDO) =====
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  aspectRatio?: number;
}

@Component({
  selector: 'bloom-about-page',
  standalone: true,
  imports: [
    CommonModule,
    NavigationComponent,
    ScrollRevealDirective
  ],
  template: `
    <div class="about-page">
      <bloom-navigation />
      
      <main class="about-content">
        <!-- Hero Section -->
        <section class="about-hero">
          <div class="container">
            <div class="hero-content" bloomScrollReveal="fadeIn">
              <h1 class="page-title">¿Quién soy?</h1>
              <p class="hero-subtitle">
                Soy <span class="highlight">Caredy</span>, pero
                <span class="highlight">Reinvención</span> podría ser mi apellido.
              </p>
            </div>
          </div>
        </section>

        <!-- Story Section -->
        <section class="story-section">
          <div class="container">
            <div class="story-layout">
              <!-- Photo Gallery - Grid Masonry de 2 Columnas -->
              <div class="photos-section" bloomScrollReveal="slideLeft">
                <div class="photos-container">
                  <h3 class="photos-title">Mi Viaje de Transformación</h3>
                  
                  <!-- Desktop: Grid Masonry 2 Columnas -->
                  <div class="masonry-grid-desktop">
                    @for (photo of profilePhotos(); track photo.id; let i = $index) {
                      <div class="masonry-item" 
                           [class]="'item-' + (i + 1)"
                           (click)="onPhotoClick(photo)">
                        <img 
                          [src]="photo.src" 
                          [alt]="photo.alt"
                          [loading]="'lazy'"
                          class="masonry-photo"
                          (error)="onImageError($event)"
                        >
                        <div class="photo-overlay">
                          <span class="photo-caption">{{ photo.alt }}</span>
                        </div>
                      </div>
                    }
                    
                    <!-- Placeholders si faltan fotos -->
                    @for (placeholder of getPlaceholders(); track $index; let i = $index) {
                      <div class="masonry-item placeholder-item" 
                           [class]="'item-' + (profilePhotos().length + i + 1)">
                        <div class="placeholder-content">
                          <span class="placeholder-icon">📸</span>
                          <span class="placeholder-text">Foto {{ profilePhotos().length + i + 1 }}</span>
                        </div>
                      </div>
                    }
                  </div>

                  <!-- Mobile: Scroll Horizontal -->
                  <div class="horizontal-scroll-mobile">
                    <div class="scroll-track">
                      @for (photo of profilePhotos(); track photo.id) {
                        <div class="scroll-item" (click)="onPhotoClick(photo)">
                          <img 
                            [src]="photo.src" 
                            [alt]="photo.alt"
                            [loading]="'lazy'"
                            class="scroll-photo"
                            (error)="onImageError($event)"
                          >
                          <div class="photo-overlay">
                            <span class="photo-caption">{{ photo.alt }}</span>
                          </div>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              </div>

              <!-- Story Text -->
              <div class="story-text" bloomScrollReveal="slideRight">
                <div class="story-content">
                  <div class="story-section-block">
                    <p>
                      Estudié comunicación, pero comencé mi carrera en Recursos Humanos, 
                      pero me encantaba la estrategia de negocios, pero yo quería dirigir, 
                      transformar, crear...
                    </p>
                  </div>

                  <div class="story-section-block">
                    <p>
                      Así que me reinventé y me posicioné en roles de liderazgo llevando 
                      prácticamente todas las áreas de negocio… Me tocó estar al frente de 
                      áreas como comercial, marketing, innovación y desarrollo, nuevos negocios, 
                      logística, cadena de suministro, recursos humanos, manufactura, finanzas, etc.
                    </p>
                  </div>

                  <div class="story-section-block">
                    <p>
                      Con eso te quiero decir que <strong>hice de todo en la vida corporativa</strong> 
                      hasta que ya no encontré forma de reinventarme, así que renuncié.
                    </p>
                  </div>

                  <div class="story-section-block highlight-section">
                    <h3>El inicio de mi búsqueda</h3>
                    <p>
                      Hace 2 años comencé una búsqueda de mí misma, y como buen cliché 
                      <strong>me fui 1 mes a la India</strong> para aprender a meditar y para 
                      sumergirme por primera vez en eso llamado energía tántrica en el 
                      <strong>centro OSHO</strong>.
                    </p>
                  </div>

                  <div class="story-section-block">
                    <p>
                      Hace 1.5 años estuve con <strong>Joe Dispenza</strong> tratando de entender 
                      ese nuevo concepto de "donde pones tu atención, pones tu energía" revelándose 
                      para mí una forma distinta de ver la vida: <em>eres lo que piensas</em>.
                    </p>
                  </div>

                  <div class="story-section-block">
                    <p>
                      Una plática este 2025 con <strong>Diego Dreyfus</strong> y un grupo de mujeres 
                      me hizo reflexionar sobre cuál es la fuerza de nuestra energía femenina. 
                      <span class="question">¿La estaremos desaprovechando?</span>
                    </p>
                  </div>

                  <div class="story-section-block discovery-section">
                    <h3>El descubrimiento que cambió todo</h3>
                    <p>
                      Finalmente, justo en Mayo de este 2025 mi algoritmo de IG me puso un video 
                      de una mujer que hacía "ejercicios" de una forma muy sexual. Yo no los entendía, 
                      pero mi morbo me hizo verlos y mi infinita curiosidad me hizo contactarles.
                    </p>
                    <p>
                      Resultó que en pocos días iban a dar por primera vez un curso en Miami. 
                      <strong>Me aventé</strong>
                    </p>
                  </div>

                  <div class="story-section-block adventure-section">
                    <h3>La aventura más loca de mi vida</h3>
                    <p>
                      En Miami, en los últimos 5 min del curso pregunté: 
                      <em>¿cómo puedo aprender más de esto?</em>
                    </p>
                    <p>
                      "Puedes ir a tomar el train the trainers en Kazajistán, lo vamos a dar en 16 días."
                    </p>
                    <p>
                      <strong>Me aventé.</strong> A los 14 días estaba en un avión con rumbo desconocido - 
                      desde el punto de vista de mi vida... Ahí neta sí me dije: 
                      <span class="emphasis">QUE CHINGADOS ESTOY HACIENDO.</span>
                    </p>
                  </div>

                  <div class="story-section-block challenge-section">
                    <p>
                      Viví la semana más extenuante de mi vida. Práctica en las mañanas y en las tardes, 
                      todo era en ruso y a mí me iban traduciendo a cachos lo que se podía. 
                      Fue algo increíble y súper retador, no sólo en la parte física, sino en la parte mental.
                    </p>
                    <p>
                      Mi cabeza no paraba de pensar y ahora <span class="emphasis">QUÉ CHINGADOS</span> 
                      hago con esto nuevo que aprendí, cómo me reinvento de nuevo.
                    </p>
                  </div>

                  <div class="story-section-block transformation-section">
                    <h3>La transformación inesperada</h3>
                    <p>
                      Algo insospechado fue que <strong>todo comenzó a fluir</strong>. 
                      Mi energía creativa se disparó, comenzaron a abrirse puertas y coincidencias 
                      para dar espacio al florecimiento de una idea que podría transformar mi vida 
                      y la de muchas mujeres más.
                    </p>
                  </div>

                  <div class="story-section-block bloom-birth">
                    <h3 class="bloom-title">Así nació BLOOM</h3>
                    <p>
                      Como la respuesta a no sólo dar clases de movimientos, sino 
                      <strong>ayudar a las mujeres a conectar con su energía sexual y 
                      liberar su poder interior.</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Quote Section -->
        <section class="final-quote">
          <div class="container">
            <blockquote class="quote-text" bloomScrollReveal="fadeIn">
              "Mi historia es la prueba de que nunca es tarde para reinventarse, 
              para buscar esa chispa que te haga sentir viva y para crear algo 
              que trascienda tu propia transformación."
            </blockquote>
            <cite class="quote-author">- Caredy</cite>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .about-page {
      background: var(--bg-primary);
      color: var(--text-primary);
      min-height: 100vh;
      position: relative;
      z-index: 1;
    }

    /* CORECCIÓN CRÍTICA: Asegurar que el contenido empiece después del nav */
    .about-content {
      margin-top: 80px; /* Cambiado de padding-top a margin-top */
      position: relative;
      z-index: 1;
    }

    /* Hero Section */
    .about-hero {
      padding: 4rem 0 6rem;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(46, 248, 160, 0.1) 100%);
      text-align: center;
    }

    .page-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: var(--font-weight-extrabold);
      margin-bottom: 1.5rem;
      line-height: 1.1;
    }

    .hero-subtitle {
      font-size: clamp(1.2rem, 3vw, 1.8rem);
      line-height: 1.4;
      color: rgba(255, 255, 255, 0.9);
      max-width: 600px;
      margin: 0 auto;
    }

    .highlight {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: var(--font-weight-bold);
    }

    /* Story Section */
    .story-section {
      padding: 6rem 0;
    }

    .story-layout {
      display: grid;
      grid-template-columns: 1fr .8fr;
      gap: 4rem;
      align-items: start;
    }

    /* Photos Section */
    .photos-section {
      position: sticky;
      top: 6rem; /* Ajustado para dejar espacio al nav */
    }

    .photos-container {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.05) 0%, 
        rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-2xl);
      padding: 1rem;
      overflow: hidden;
    }

    .photos-title {
      font-size: 1.5rem;
      font-weight: var(--font-weight-bold);
      color: var(--accent-cyan);
      margin-bottom: 2rem;
      text-align: center;
    }

    /* ===== DESKTOP: MASONRY GRID 2 COLUMNAS ===== */
    .masonry-grid-desktop {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-auto-rows: 100px; /* Aumentado de 80px a 100px */
      gap: 1rem; /* Aumentado gap */
      width: 100%;
      min-height: 800px; /* Altura mínima para mejor visualización */
    }

    .masonry-item {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all 0.3s ease;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.2) 0%, 
        rgba(46, 248, 160, 0.2) 100%);
    }

    .masonry-item:hover {
      transform: scale(1.03);
      z-index: 2;
      box-shadow: 0 10px 30px rgba(196, 1, 226, 0.4);
    }

    .masonry-photo {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      transition: transform 0.3s ease;
    }

    .masonry-item:hover .masonry-photo {
      transform: scale(1.05);
    }

    /* Grid Spans para Layout Masonry - IMÁGENES MÁS GRANDES */
    .item-1 { grid-row-end: span 4; } /* Muy alta */
    .item-2 { grid-row-end: span 4; } /* LA MÁS GRANDE - para mostrar mejor el cuerpo */
    .item-3 { grid-row-end: span 3; } /* Alta */
    .item-4 { grid-row-end: span 4; } /* Muy alta */
    .item-5 { grid-row-end: span 3; } /* Alta */

    /* Photo Overlay */
    .photo-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.9));
      padding: .5rem;
      transform: translateY(100%);
      transition: transform 0.3s ease;
    }

    .masonry-item:hover .photo-overlay {
      transform: translateY(0);
    }

    .photo-caption {
      color: white;
      font-size: 0.9rem;
      font-weight: var(--font-weight-semibold);
      line-height: 1.2;
      display: block;
    }

    /* Placeholders */
    .placeholder-item {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.1) 0%, 
        rgba(255, 255, 255, 0.05) 100%);
      border: 2px dashed rgba(255, 255, 255, 0.3);
    }

    .placeholder-content {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .placeholder-icon {
      font-size: 2rem;
      opacity: 0.7;
    }

    .placeholder-text {
      font-size: 0.9rem;
      opacity: 0.7;
      text-align: center;
    }

    /* ===== MOBILE: HORIZONTAL SCROLL - CORREGIDO ===== */
    .horizontal-scroll-mobile {
      display: none;
      width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      -ms-overflow-style: none;
      padding: 0.5rem 0; /* Padding interno */
    }

    .horizontal-scroll-mobile::-webkit-scrollbar {
      display: none;
    }

    .scroll-track {
      display: flex;
      gap: 1rem;
      padding: 0; /* Sin padding adicional */
      width: max-content; /* Ancho según contenido */
    }

    .scroll-item {
      flex-shrink: 0;
      width: 220px; /* Ancho fijo más grande */
      height: 280px; /* Altura más grande */
      border-radius: var(--radius-lg);
      overflow: hidden;
      position: relative;
      cursor: pointer;
      transition: transform 0.3s ease;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.2) 0%, 
        rgba(46, 248, 160, 0.2) 100%);
    }

    .scroll-item:hover {
      transform: scale(1.05);
    }

    .scroll-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
    }

    /* ===== CONTAINER FIXES ===== */
    .photos-container {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.05) 0%, 
        rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-2xl);
      padding: 1.5rem;
      overflow: hidden; /* Importante: evita desbordamiento */
      width: 100%; /* Asegurar ancho completo */
      max-width: 100%; /* No exceder el contenedor padre */
    }

    /* Story Content Styles */
    .story-content {
      font-size: 1.1rem;
      line-height: 1.7;
    }

    .story-section-block {
      margin-bottom: 2.5rem;
      padding: 1.5rem 0;
    }

    .story-section-block p {
      margin-bottom: 1rem;
      color: rgba(255, 255, 255, 0.9);
    }

    .story-section-block strong {
      color: var(--accent-green);
      font-weight: var(--font-weight-semibold);
    }

    .story-section-block em {
      color: var(--accent-cyan);
      font-style: italic;
    }

    .story-section-block h3 {
      color: var(--accent-pink);
      font-size: 1.4rem;
      font-weight: var(--font-weight-semibold);
      margin-bottom: 1rem;
    }

    .question {
      color: var(--accent-purple);
      font-weight: var(--font-weight-medium);
      font-style: italic;
    }

    .emphasis {
      color: var(--accent-red);
      font-weight: var(--font-weight-bold);
      text-transform: uppercase;
    }

    /* Special Sections */
    .highlight-section {
      background: linear-gradient(135deg, 
        rgba(1, 196, 231, 0.1) 0%, 
        rgba(46, 248, 160, 0.1) 100%);
      border-left: 4px solid var(--accent-cyan);
      padding: 2rem !important;
      border-radius: var(--radius-lg);
    }

    .discovery-section {
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(248, 45, 151, 0.1) 100%);
      border-left: 4px solid var(--accent-purple);
      padding: 2rem !important;
      border-radius: var(--radius-lg);
    }

    .adventure-section {
      background: linear-gradient(135deg, 
        rgba(255, 5, 52, 0.1) 0%, 
        rgba(196, 1, 226, 0.1) 100%);
      border-left: 4px solid var(--accent-red);
      padding: 2rem !important;
      border-radius: var(--radius-lg);
    }

    .challenge-section {
      background: linear-gradient(135deg, 
        rgba(248, 45, 151, 0.1) 0%, 
        rgba(1, 196, 231, 0.1) 100%);
      border-left: 4px solid var(--accent-pink);
      padding: 2rem !important;
      border-radius: var(--radius-lg);
    }

    .transformation-section {
      background: linear-gradient(135deg, 
        rgba(46, 248, 160, 0.1) 0%, 
        rgba(1, 196, 231, 0.1) 100%);
      border-left: 4px solid var(--accent-green);
      padding: 2rem !important;
      border-radius: var(--radius-lg);
    }

    .bloom-birth {
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.15) 0%, 
        rgba(46, 248, 160, 0.15) 50%,
        rgba(1, 196, 231, 0.15) 100%);
      border: 2px solid;
      border-image: linear-gradient(135deg, var(--accent-purple), var(--accent-green), var(--accent-cyan)) 1;
      padding: 3rem !important;
      border-radius: var(--radius-xl);
      text-align: center;
    }

    .bloom-title {
      font-size: 2rem !important;
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-green));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 1.5rem !important;
    }

    /* Final Quote */
    .final-quote {
      padding: 6rem 0;
      background: linear-gradient(135deg, 
        rgba(46, 248, 160, 0.1) 0%, 
        rgba(196, 1, 226, 0.1) 100%);
      text-align: center;
    }

    .quote-text {
      font-size: clamp(1.2rem, 3vw, 1.6rem);
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      font-style: italic;
      margin: 0 0 2rem 0;
      max-width: 800px;
      margin-left: auto;
      margin-right: auto;
      position: relative;
      padding: 2rem;
    }

    .quote-text::before,
    .quote-text::after {
      content: '"';
      font-size: 3rem;
      color: var(--accent-green);
      position: absolute;
      font-family: serif;
    }

    .quote-text::before {
      top: 0;
      left: 0;
    }

    .quote-text::after {
      bottom: 0;
      right: 0;
    }

    .quote-author {
      font-size: 1.2rem;
      color: var(--accent-green);
      font-weight: var(--font-weight-semibold);
      font-style: normal;
    }

    /* ===== RESPONSIVE BREAKPOINTS ===== */

    /* Tablet (768px - 1199px) */
    @media (max-width: 1199px) {
      .story-layout {
        gap: 3rem;
      }

      .masonry-grid-desktop {
        grid-auto-rows: 70px;
        gap: 0.75rem;
      }

      .photos-section {
        top: 5rem;
      }
    }

    /* Medium Tablet (768px - 1023px) */
    @media (max-width: 1023px) {
      .story-layout {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .photos-section {
        position: static;
      }

      .masonry-grid-desktop {
        grid-auto-rows: 60px;
      }

      .item-1 { grid-row-end: span 4; }
      .item-2 { grid-row-end: span 3; }
      .item-3 { grid-row-end: span 5; }
      .item-4 { grid-row-end: span 3; }
      .item-5 { grid-row-end: span 4; }
    }

    /* Mobile Large (481px - 767px) */
    @media (max-width: 767px) {
      .about-content {
        margin-top: 70px; /* Ajuste para móvil */
      }

      .story-section {
        padding: 4rem 0;
      }

      .masonry-grid-desktop {
        display: none;
      }

      .horizontal-scroll-mobile {
        display: block;
      }

      .photos-container {
        padding: 1.5rem 1rem; /* Padding reducido en móvil */
        overflow-x: hidden; /* Evitar desbordamiento horizontal */
      }

      .scroll-item {
        width: 200px; /* Ancho ajustado para móvil */
        height: 260px;
      }

      /* Asegurar que el container padre no se desborde */
      .photos-section {
        width: 100%;
        overflow: hidden;
      }

      .story-layout {
        gap: 2rem;
      }
    }

    /* Mobile Small (≤ 480px) */
    @media (max-width: 480px) {
      .about-content {
        margin-top: 60px;
      }

      .about-hero,
      .story-section,
      .final-quote {
        padding: 3rem 0;
      }

      .scroll-item {
        width: 180px; /* Más pequeño para pantallas pequeñas */
        height: 240px;
      }

      .photos-container {
        padding: 1rem 0.5rem; /* Padding mínimo */
      }

      .photos-title {
        font-size: 1.3rem;
        margin-bottom: 1.5rem;
      }

      .story-section-block {
        margin-bottom: 2rem;
        padding: 1rem 0;
      }

      .highlight-section,
      .discovery-section,
      .adventure-section,
      .challenge-section,
      .transformation-section,
      .bloom-birth {
        padding: 1.5rem !important;
      }

      /* Contenedores principales sin overflow */
      .container {
        padding: 0 1rem;
        overflow-x: hidden;
      }
    }

    /* ===== ACCESSIBILITY ===== */
    @media (prefers-reduced-motion: reduce) {
      .masonry-item,
      .scroll-item,
      .masonry-photo,
      .scroll-photo {
        transition: none;
      }

      .masonry-item:hover,
      .scroll-item:hover {
        transform: none;
      }
    }

    .masonry-item:focus,
    .scroll-item:focus {
      outline: 2px solid var(--accent-cyan);
      outline-offset: 2px;
    }
  `]
})
export class AboutPage {
  // Angular 20: Signal con las fotos de Bloom
  readonly profilePhotos = signal<PhotoItem[]>([
    {
      id: '1',
      src: '/assets/images/about/fotos-libdo1.png',
      alt: 'Círculo de mujeres - La magia sucede cuando nos reunimos',
       aspectRatio: 0.5,
    },
    {
      id: '2',
      src: '/assets/images/about/fotos-libdo2.png',
      alt: 'Práctica del método LIBDO - Movimientos conscientes y sensuales',
      aspectRatio: 0.3,
    },
    {
      id: '3',
      src: '/assets/images/about/fotos-libdo3.png',
      alt: 'Respiraciones tántricas - Liberando bloqueos energéticos',
      aspectRatio: 0.2,
    },
    {
      id: '4',
      src: '/assets/images/about/fotos-libdo4.png',
      alt: 'Empoderamiento femenino - Reconectando con nuestro poder',
      aspectRatio: 0.1,
    },
    {
      id: '5',
      src: '/assets/images/about/fotos-libdo5.png',
      alt: 'Transformación integral - Cuerpo, energía y vida',
      aspectRatio: 1.3,
    },
    
  ]);
  // Methods
  onPhotoClick(photo: PhotoItem): void {
    console.log('Photo clicked:', photo);
    // Implementar modal/lightbox si es necesario
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    // Mostrar placeholder en caso de error
    img.style.display = 'none';
    console.log('Error loading image:', img.src);
  }

  getPlaceholders(): any[] {
    const needed = Math.max(0, 5 - this.profilePhotos().length);
    return Array(needed).fill(null);
  }
}
