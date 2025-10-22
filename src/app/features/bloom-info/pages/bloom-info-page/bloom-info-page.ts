// ===== src/app/features/bloom-info/pages/bloom-info-page/bloom-info-page.ts (OPTIMIZADO) =====
import { Component, effect, ElementRef, signal, ViewChild } from '@angular/core';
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
  selector: 'bloom-bloom-info-page',
  standalone: true,
  imports: [CommonModule, NavigationComponent, ScrollRevealDirective],
  template: `
    <div class="bloom-info-page">
      <bloom-navigation />
      
      <main class="bloom-info-content">
        <!-- Hero Section -->
        <section class="bloom-hero">
          <div class="container">
            <div class="hero-content" bloomScrollReveal="fadeIn">
              <h1 class="page-title">
                Qué es <span class="bloom-highlight">BLOOM</span>
              </h1>
              <p class="hero-subtitle">
                Un movimiento de transformación creado para mujeres que quieren reconectar 
                con su energía sexual, liberar su poder interior y sentirse plenas, 
                sensuales y seguras.
              </p>
            </div>
          </div>
        </section>

        <!-- Mission Section -->
        <section class="mission-section">
          <div class="container">
            <div class="mission-layout">
              <div class="mission-text" bloomScrollReveal="slideRight">
                <h3 class="section-title"></h3>
                <div class="mission-content">
                  <h3 class="section-title">Nuestra Misión</h3>
                  <p class="mission-statement">
                    En <strong>Bloom</strong> creemos que la energía sexual femenina es una 
                    <span class="highlight">fuerza creadora</span>: nos da vida, vitalidad, 
                    creatividad y conexión profunda con nosotras mismas.
                  </p>
                  
                  <p>
                    Sin embargo, sabemos que muchas mujeres viven desconectadas de su placer, 
                    atrapadas en rutinas, culpas o inseguridades que las apagan.
                  </p>
                  
                  <div class="mission-quote">
                    <blockquote>
                      "Bloom es mucho más que un curso. Es un espacio seguro, profundo y 
                      femenino donde transformar tu cuerpo, tu energía y tu vida."
                    </blockquote>
                  </div>
                </div>
              </div>
               <div class="photos-container">
              <!-- Photo Gallery Optimizada -->
              <div class="mission-visual" bloomScrollReveal="slideLeft">
                <div class="photos-container">
                  <h3 class="photos-title">Imágenes de Bloom</h3>
                  
                  <!-- Desktop: Grid Masonry 2 Columnas -->
                  <div class="masonry-grid-desktop" #scrollContainer  >
                    @for (photo of bloomPhotos(); track photo.id; let i = $index) {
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
                           [class]="'item-' + (bloomPhotos().length + i + 1)">
                        <div class="placeholder-content">
                          <span class="placeholder-icon">🌸</span>
                          <span class="placeholder-text">Imagen {{ bloomPhotos().length + i + 1 }}</span>
                        </div>
                      </div>
                    }
                  </div>

                  <!-- Mobile: Scroll Horizontal -->
                  <div class="horizontal-scroll-mobile">
                    <div class="scroll-track">
                      @for (photo of bloomPhotos(); track photo.id) {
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
            
            
                    </div>
            </div>
          </div>
        </section>

        <!-- Methodology Section -->
        <section class="methodology-section">
          <div class="container">
            <div class="methodology-header" bloomScrollReveal="fadeIn">
              <h2 class="section-title centered">
                Nuestra <span class="highlight">Metodología Única</span>
              </h2>
              <p class="section-subtitle">
                Por eso creamos una metodología única que integra:
              </p>
            </div>

            <div class="methodology-grid">
              <!-- LIBDO Method -->
              <div class="method-card libdo-card" bloomScrollReveal="slideUp" [delay]="100">
                <div class="method-icon">🔥</div>
                <h3 class="method-title">INTIMIFLEX</h3>
                <p class="method-description">
                  Un método de movimiento pélvico consciente para despertar tu energía y tu sensualidad.
                </p>
                <div class="method-benefits">
                  <ul>
                    <li>Fortalece el suelo pélvico</li>
                    <li>Aumenta la sensibilidad</li>
                    <li>Mejora la circulación</li>
                    <li>Conecta con tu feminidad</li>
                  </ul>
                </div>
              </div>

              <!-- Tantric Breathing -->
              <div class="method-card breathing-card" bloomScrollReveal="slideUp" [delay]="300">
                <div class="method-icon">🌬️</div>
                <h3 class="method-title">Respiraciones Tántricas</h3>
                <p class="method-description">
                  Para liberar bloqueos y sentirte más presente en tu cuerpo y emociones.
                </p>
                <div class="method-benefits">
                  <ul>
                    <li>Libera tensiones</li>
                    <li>Calma la mente</li>
                    <li>Aumenta la energía vital</li>
                    <li>Conecta con tu esencia</li>
                  </ul>
                </div>
              </div>

              <!-- Guided Reflections -->
              <div class="method-card reflection-card" bloomScrollReveal="slideUp" [delay]="500">
                <div class="method-icon">🪷</div>
                <h3 class="method-title">Reflexiones Guiadas</h3>
                <p class="method-description">
                  Que te acompañan a sanar, empoderarte y crear nuevas formas de relacionarte 
                  contigo y con tu pareja.
                </p>
                <div class="method-benefits">
                  <ul>
                    <li>Sana heridas emocionales</li>
                    <li>Desarrolla autoestima</li>
                    <li>Mejora relaciones</li>
                    <li>Crea nuevos patrones</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Values Section -->
        <section class="values-section">
          <div class="container">
            <div class="values-content" bloomScrollReveal="fadeIn">
              <h2 class="section-title centered">
                Nuestros <span class="highlight">Valores</span>
              </h2>
              
              <div class="values-grid">
                <div class="value-item" bloomScrollReveal="slideUp" [delay]="100">
                  <div class="value-icon">🛡️</div>
                  <h3 class="value-title">Espacio Seguro</h3>
                  <p class="value-description">
                    Creamos un ambiente libre de juicios donde puedas explorar 
                    y expresar tu feminidad sin miedo.
                  </p>
                </div>
                
                <div class="value-item" bloomScrollReveal="slideUp" [delay]="200">
                  <div class="value-icon">🌊</div>
                  <h3 class="value-title">Profundidad</h3>
                  <p class="value-description">
                    Vamos más allá de la superficie para trabajar desde las raíces 
                    de tu ser y crear cambios duraderos.
                  </p>
                </div>
                
                <div class="value-item" bloomScrollReveal="slideUp" [delay]="300">
                  <div class="value-icon">👥</div>
                  <h3 class="value-title">Sororidad</h3>
                  <p class="value-description">
                    La magia sucede cuando las mujeres nos apoyamos mutuamente 
                    en nuestro crecimiento.
                  </p>
                </div>
                
                <div class="value-item" bloomScrollReveal="slideUp" [delay]="400">
                  <div class="value-icon">✨</div>
                  <h3 class="value-title">Transformación</h3>
                  <p class="value-description">
                    Cada mujer tiene el poder de transformar su vida y nosotras 
                    te acompañamos en ese proceso.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Manifesto Section -->
        <section class="manifesto-section">
          <div class="container">
            <div class="manifesto-content" bloomScrollReveal="fadeIn">
              <h2 class="manifesto-title">
                El Recordatorio de <span class="bloom-highlight">BLOOM</span>
              </h2>
              <blockquote class="manifesto-quote">
                "Tu placer y tu poder son sagrados y sólo dependen de ti."
              </blockquote>
              <p class="manifesto-text">
                Este es el recordatorio que llevamos en cada taller, en cada movimiento, 
                en cada respiración. Porque creemos profundamente que cada mujer merece 
                sentirse plena, poderosa y conectada con su esencia más auténtica.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .bloom-info-page {
      background: var(--bg-primary);
      color: var(--text-primary);
      min-height: 100vh;
      position: relative;
      z-index: 1;
    }

    .mission-visual {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}


    /* CORECCIÓN CRÍTICA: Asegurar que el contenido empiece después del nav */
    .bloom-info-content {
      margin-top: 80px; /* Igual que About page */
      position: relative;
      z-index: 1;
    }

    /* Hero Section */
    .bloom-hero {
      padding: 4rem 0 6rem;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(46, 248, 160, 0.1) 50%,
        rgba(1, 196, 231, 0.1) 100%);
      text-align: center;
    }

    .page-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: var(--font-weight-extrabold);
      margin-top: 3rem;
      line-height: 1.1;
    }

    .bloom-highlight {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-green), var(--accent-cyan));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: inline-block;
      animation: pulse 2s infinite;
    }

    .hero-subtitle {
      font-size: clamp(1.1rem, 2.5vw, 1.4rem);
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      max-width: 800px;
      margin: 0 auto;
    }

    /* Mission Section */
    .mission-section {
      padding: 6rem 0;
    }

    .mission-layout {
      display: grid;
      grid-template-columns: 1.2fr 1.8fr;
      gap: 4rem;
      align-items: start;
    }

    .section-title {
      font-size: clamp(2rem, 4vw, 2.8rem);
      font-weight: var(--font-weight-bold);
      margin-bottom: 7rem;
      color: var(--text-primary);
    }

    .section-title.centered {
      text-align: center;
    }

    .highlight {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .mission-content {
      font-size: 1.1rem;
      line-height: 1.7;
    }

    .mission-statement {
      font-size: 1.2rem;
      margin-bottom: 1.5rem;
      color: rgba(255, 255, 255, 0.95);
    }

    .mission-statement strong {
      color: var(--accent-green);
    }

    .mission-content p {
      margin-bottom: 1.5rem;
      color: rgba(255, 255, 255, 0.9);
    }

    .mission-quote {
      background: linear-gradient(135deg, 
        rgba(46, 248, 160, 0.1) 0%, 
        rgba(1, 196, 231, 0.1) 100%);
      border-left: 4px solid var(--accent-green);
      padding: 2rem;
      border-radius: var(--radius-lg);
      margin-top: 2rem;
    }

    .mission-quote blockquote {
      font-size: 1.2rem;
      font-style: italic;
      color: var(--accent-green);
      margin: 0;
      line-height: 1.5;
    }

    /* Photos Section - IGUAL QUE ABOUT PAGE */
    .photos-container {
  
  
  box-sizing: border-box;
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.05) 0%, 
        rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-2xl);
      padding: 1.5rem;
      overflow: hidden;
      width: 100%;
      max-width: 100%;
    }

    .photos-title {
      font-size: 1.3rem;
      font-weight: var(--font-weight-bold);
      color: var(--accent-pink);
      margin-bottom: 2rem;
      text-align: center;
    }

    /* ===== DESKTOP: MASONRY GRID 2 COLUMNAS ===== */
    .masonry-grid-desktop {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-auto-rows: 100px;
      gap: 1rem;
      width: 100%;
      min-height: 500px;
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

    /* Grid Spans para Layout Masonry */
    .item-1 { grid-row-end: span 4; }
    .item-2 { grid-row-end: span 3; } /* Más grande */
    .item-3 { grid-row-end: span 3; }
    .item-4 { grid-row-end: span 4; }
    .item-5 { grid-row-end: span 3; }

    /* Photo Overlay */
    .photo-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.9));
      padding: 0.75rem;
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

    /* ===== MOBILE: HORIZONTAL SCROLL ===== */
    .horizontal-scroll-mobile {
      display: none;
      width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      -ms-overflow-style: none;
      padding: 0.5rem 0;
    }

    .horizontal-scroll-mobile::-webkit-scrollbar {
      display: none;
    }

    .scroll-track {
      display: flex;
      gap: 1rem;
      padding: 0;
      width: max-content;
    }

    .scroll-item {
      flex-shrink: 0;
      width: 220px;
      height: 280px;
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

    /* Methodology Section */
    .methodology-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, 
        rgba(1, 196, 231, 0.05) 0%, 
        rgba(196, 1, 226, 0.05) 100%);
    }

    .methodology-header {
      text-align: center;
      margin-bottom: 4rem;
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: var(--accent-cyan);
      font-weight: var(--font-weight-medium);
      margin-top: 1rem;
    }

    .methodology-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .method-card {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.08) 0%, 
        rgba(255, 255, 255, 0.04) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-2xl);
      padding: 2.5rem;
   text-align: center;
      transition: all var(--transition-normal);
      position: relative;
      overflow: hidden;
    }

    .method-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
    }

    .method-card.libdo-card::before {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
    }

    .method-card.breathing-card::before {
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-green));
    }

    .method-card.reflection-card::before {
      background: linear-gradient(135deg, var(--accent-green), var(--accent-purple));
    }

    .method-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(196, 1, 226, 0.2);
    }

    .method-icon {
      font-size: 3rem;
      margin-bottom: 1.5rem;
      display: block;
    }

    .method-title {
      font-size: 1.9rem;
      font-weight: var(--font-weight-bold);
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .method-description {
      font-size: 1.5rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 1.5rem;
    }

    .method-benefits ul {
      list-style: none;
      padding: 0;
      text-align: left;
    }

    .method-benefits li {
      position: relative;
      padding-left: 1.5rem;
      margin-bottom: 0.5rem;
      color: rgba(255, 255, 255, 0.8);
      font-size: 1.2rem;
    }

    .method-benefits li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--accent-green);
      font-weight: bold;
    }

    /* Values Section */
    .values-section {
      padding: 6rem 0;
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }

    .value-item {
      text-align: center;
      padding: 2rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-xl);
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all var(--transition-normal);
    }

    .value-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-5px);
    }

    .value-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      display: block;
    }

    .value-title {
      font-size: 1.3rem;
      font-weight: var(--font-weight-semibold);
      color: var(--accent-cyan);
      margin-bottom: 1rem;
    }

    .value-description {
      font-size: 1rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      margin: 0;
    }

    /* Manifesto Section */
    .manifesto-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(46, 248, 160, 0.1) 100%);
      text-align: center;
    }

    .manifesto-title {
      font-size: clamp(2rem, 4vw, 2.8rem);
      font-weight: var(--font-weight-bold);
      margin-bottom: 2rem;
      color: var(--text-primary);
    }

    .manifesto-quote {
      font-size: clamp(1.5rem, 4vw, 2.2rem);
      font-weight: var(--font-weight-semibold);
      color: var(--accent-pink);
      font-style: italic;
      margin: 2rem 0;
      line-height: 1.3;
      position: relative;
    }

    .manifesto-quote::before,
    .manifesto-quote::after {
      content: '"';
      font-size: 3rem;
      color: var(--accent-purple);
      position: absolute;
      font-family: serif;
    }

    .manifesto-quote::before {
      top: -1rem;
      left: -2rem;
    }

    .manifesto-quote::after {
      bottom: -1rem;
      right: -2rem;
    }

    .manifesto-text {
      font-size: 1.2rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      max-width: 800px;
      margin: 0 auto;
    }

    /* ===== RESPONSIVE BREAKPOINTS ===== */

    /* Tablet (768px - 1199px) */
    @media (max-width: 1199px) {
      .mission-layout {
        gap: 3rem;
      }

      .masonry-grid-desktop {
        grid-auto-rows: 80px;
        min-height: 600px;
      }
    }

    /* Medium Tablet (768px - 1023px) */
    @media (max-width: 1023px) {
      .mission-layout {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .masonry-grid-desktop {
        grid-auto-rows: 70px;
        min-height: 500px;
      }

      .methodology-header {
        margin-bottom: 3rem;
      }

      .values-grid {
        margin-top: 2rem;
      }
    }

    /* Mobile Large (481px - 767px) */
    @media (max-width: 767px) {
      .bloom-info-content {
        margin-top: 70px;
      }

      .bloom-hero,
      .mission-section,
      .methodology-section,
      .values-section,
      .manifesto-section {
        padding: 4rem 0;
      }

      .masonry-grid-desktop {
        display: none;
      }

      .horizontal-scroll-mobile {
        display: block;
      }

      .photos-container {
        padding: 1.5rem 1rem;
        overflow-x: hidden;
      }

      .scroll-item {
        width: 200px;
        height: 260px;
      }

      .method-card,
      .value-item {
        padding: 2rem;
      }
      .page-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: var(--font-weight-extrabold);
      margin-top: 7rem;
      line-height: 1.1;
    }
    .section-title {
      font-size: clamp(2rem, 4vw, 2.8rem);
      font-weight: var(--font-weight-bold);
      margin-bottom: 1rem;
      margin-left: .5rem;
      text-align: center;  
      color: var(--text-primary);
    }
  
 
 
    .method-title {
      font-size: 2.5rem;
      font-weight: var(--font-weight-bold);
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    .method-description {
      font-size: 1.4rem;
     
    }
   .method-benefits li {
      font-size: 1.2rem;
   }

  }
    /* Mobile Small (≤ 480px) */
    @media (max-width: 480px) {
      .bloom-info-content {
        margin-top: 60px;
      }

      .bloom-hero,
      .mission-section,
      .methodology-section,
      .values-section,
      .manifesto-section {
        padding: 3rem 0;
      }

      .scroll-item {
        width: 180px;
        height: 240px;
      }

      .photos-container {
        padding: 1rem 0.5rem;
      }

      .manifesto-quote::before,
      .manifesto-quote::after {
        display: none;
      }

      .container {
        padding: 0 1rem;
        overflow-x: hidden;
      }
    }

    /* ===== ACCESSIBILITY ===== */
    @media (prefers-reduced-motion: reduce) {
      .masonry-item,
      .scroll-item,
      .method-card,
      .value-item {
        transition: none;
      }

      .masonry-item:hover,
      .scroll-item:hover,
      .method-card:hover,
      .value-item:hover {
        transform: none;
      }
    }

    .masonry-item:focus,
    .scroll-item:focus {
      outline: 2px solid var(--accent-cyan);
      outline-offset: 2px;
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
 @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .auto-scroll .scroll-track {
      animation: autoScroll 20s linear infinite;
    }

    .auto-scroll.paused .scroll-track {
      animation-play-state: paused;
    }

    @keyframes autoScroll {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }
  `]
})
export class BloomInfoPage {

   itemsPerSection: number = 3;
   autoScrollEnabled: boolean = true;
   scrollSpeed: number = 20000;
  // Angular 20: Signal con las fotos de Bloom
  readonly bloomPhotos = signal<PhotoItem[]>([
    {
      id: '1',
      src: '/assets/images/carousel/BLOOM 1.jpg',
      alt: 'Método LIBDO - Movimientos pélvicos conscientes y sensuales',
      aspectRatio: 1.2
    },
    {
      id: '2',
      src: '/assets/images/carousel/BLOOM 2.jpg',
      alt: 'Respiraciones tántricas - Liberando bloqueos energéticos',
      aspectRatio: 0.8
    },
    {
      id: '3',
      src: '/assets/images/carousel/BLOOM 3.jpg',
      alt: 'Círculo de mujeres - La magia de reunirnos en sororidad',
      aspectRatio: 1.4
    },
    {
      id: '4',
      src: '/assets/images/carousel/BLOOM 4.jpg',
      alt: 'Empoderamiento femenino - Reconectando con nuestro poder interior',
      aspectRatio: 1.0
    },
    {
      id: '5',
      src: '/assets/images/carousel/BLOOM 5.jpg',
      alt: 'Transformación integral - Cuerpo, energía y vida en armonía',
      aspectRatio: 1.3
    }
  ]);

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
    const needed = Math.max(0, 5 - this.bloomPhotos().length);
    return Array(needed).fill(null);
  }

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
      const sections = Math.ceil(this.bloomPhotos.length / this.itemsPerSection);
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
    const totalWidth = this.bloomPhotos.length * itemWidth;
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


  onImageLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.removeAttribute('data-error');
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