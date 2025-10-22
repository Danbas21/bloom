// ===== src/app/features/landing/pages/landing-page/landing-page.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent, OptimizedImage, OptimizedVideo } from '@shared/components';
import {
  HeroBannerComponent,
  CentralSectionComponent,
  // ButtonComponent,
  TestimonialsCarouselComponent,
  VipBonusComponent,
} from '../../components';

import { WhatsappFloatButtonComponent } from "@shared/components/whatsapp-float-button/whatsapp-float-button";


@Component({
  selector: 'bloom-landing-page',
  standalone: true,
  imports: [
    CommonModule,
    NavigationComponent,
    HeroBannerComponent,
    CentralSectionComponent,
    // ButtonComponent,
    TestimonialsCarouselComponent,
    VipBonusComponent,
    OptimizedImage,
    WhatsappFloatButtonComponent,
    OptimizedVideo,
],
  template: `
    <div class="landing-page">
      <!-- Navigation -->
      <bloom-navigation />

      <!-- Hero Banner with Video -->
      <bloom-hero-banner />

      <!-- Central Section with Questions -->
      <bloom-central-section />

      <app-whatsapp-float-button
  phoneNumber="525580107803"
  message="Hola! Me contacto desde tu sitio web."
  [expanded]="false">
</app-whatsapp-float-button>

      <!-- First CTA -->
      <!-- <bloom-button
        [title]="'¿Lista para transformar tu vida?'"
        [buttonText]="'18 y 19 OCT / RESERVAR AHORA próximo taller'"
        [subtitle]="'Plazas limitadas - No te quedes sin el tuyo'"
        sectionId="cta-1"
      /> -->

      <!-- Separator Message -->
      <section class="separator-section">
        <div class="container">
          <div class="separator-content">
          <img class= "section-2" src="assets/images/hero/section2.svg" alt="" width="70%" height="60%"/>
          </div>
        </div>
      </section>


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
              <div class="method-card libdo-card" bloomScrollReveal="slideUp" >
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
              <div class="method-card breathing-card" bloomScrollReveal="slideUp" >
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
              <div class="method-card reflection-card" bloomScrollReveal="slideUp" >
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

      <!-- Media Sections -->
      <section class="media-section">
        <div class="container">
          <!-- Connection Section -->
          <div class="media-block" id="connection-section">
            <div class="media-content">
              <div class="media-image">
                <!-- Aquí va imagen/video de Respiración tántrica -->
                <div class="image-placeholder breathwork">
                  <app-optimized-video
                    [config]="{
                      src: 'assets/video/respiracion.mp4',
                 
                      autoplay: true,
                      loop: true,
                      muted: true
                    }"
                    [soundEnabled]="false"
                    [volumeAdjustable]="false"
                  >
                  </app-optimized-video>
                </div>
              </div>
              <div class="media-text">
                <h3 class="media-title">Conexión contigo</h3>
                <div class="media-description">
                    <p>
                    <strong>Donde pones la atención pones la energía.</strong>
                  </p>
                    <ul class="benefits-list">
                    <li class="benefit-item">
                      <span class="benefit-icon">📌</span>
                      <span
                        > A través de meditaciones guiadas, conectarás con tu energía
                    sexual. Aprenderás a identificarla y usarla a tu favor.</span
                      >
                    </li>
                    <li class="benefit-item">
                      <span class="benefit-icon">📌</span>
                      <span
                        >  Tu energía está presente para ti en todo momento, son tus
                    prácticas las que definen el uso que le das a esa energía.</span
                      >
                    </li>
                    <li class="benefit-item">
                      <span class="benefit-icon">📌</span>
                      <span
                        >Las respiraciones y meditaciones tántricas te ayudarán a
                    entrar en contacto contigo.</span
                      >
                    </li>
                  
                  </ul>

              
                </div>
              </div>
            </div>
          </div>

          <!-- Movement Section -->
          <div class="media-block " id="movement-section">
            <div class="media-content">
              <div class="media-text">
                <h3 class="media-title">
                  Activa tu energía, despierta tu poder
                </h3>
                <div class="media-description">
                  <p>
                    Con movimientos conscientes y sensuales, el
                    <strong>método INTIMIFLEX</strong> te guía para lograr:
                  </p>
                  <ul class="benefits-list">
                    <li class="benefit-item">
                      <span class="benefit-icon">🌺</span>
                      <span
                        >Fortalecer tu suelo pélvico y revitalizar tu zona
                        íntima. (Que por cierto juega un papel FUNDAMENTAL en el
                        disfrute de tu pareja 🔥😈)</span
                      >
                    </li>
                    <li class="benefit-item">
                      <span class="benefit-icon">🔥</span>
                      <span
                        >Aumentar tu deseo sexual y recuperar la conexión con tu
                        placer.</span
                      >
                    </li>
                    <li class="benefit-item">
                      <span class="benefit-icon">🪷</span>
                      <span
                        >Transformar el estrés y el cansancio en sensualidad y
                        confianza.</span
                      >
                    </li>
                    <li class="benefit-item">
                      <span class="benefit-icon">✨</span>
                      <span
                        >Despertar tu poder creativo y femenino desde
                        adentro.</span
                      >
                    </li>
                  </ul>
                </div>
              </div>
              <div class="media-image">
                <!-- Aquí va video de movimientos LIBDO -->
                <div class="image-placeholder movement">

                 <app-optimized-video
                    [config]="{
                      src: 'assets/video/movimientos.mp4',
                      autoplay: true,
                      loop: true,
                      muted: true
                    }"
                    [soundEnabled]="true"
                    [volumeAdjustable]="true"
                  >
                  </app-optimized-video>
                </div>
              </div>
            </div>
          </div>

          <!-- Community Section -->
          <div class="media-block" id="community-section">
            <div class="media-content">
              <div class="media-image">
                <!-- Aquí va imagen de círculo de mujeres -->
                 <div class="responsive-height">
                <div class="image-placeholder community">
                  <app-optimized-image
                [config]="{
                  src: 'assets/images/circulo.jpg',
                  alt: 'test-photo',
                  width: 450,
               
                  height: 450
                }"  
              >
              </app-optimized-image>
                </div>
                 </div>
              </div>
              <div class="media-text">
                <h3 class="media-title">
                  Cuando las mujeres nos reunimos, la magia sucede
                </h3>
                <div class="media-description">
                  <p>
                    Este es un llamado para mujeres como tú, que son capaces de
                    llevar su vida al siguiente nivel y están dispuestas a
                    compartirlo con otras mujeres que son espejo de los deseos
                    que nos unen a todas.
                  </p>
                  <p>
                    Las reflexiones profundas de cada mujer nutren el
                    aprendizaje de todas.
                  </p>
                  <p>
                    <strong
                      >Juntas aprendemos, juntas crecemos y liberamos el poder
                      interior.</strong
                    >
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Second CTA -->
      <!-- <bloom-button 
        [buttonText]="'18 y 19 OCT / RESERVAR AHORA próximo taller'"
        [subtitle]="'Último llamado - Cupos limitados'"
        sectionId="cta-2"
      /> -->

      <!-- VIP Bonus Section -->
      <bloom-vip-bonus />

      <!-- Testimonials Carousel -->
      <bloom-testimonials-carousel />

      <!-- Final CTA -->
      <!-- <bloom-button 
        [title]="'¿Lista para vivir tu transformación?'"
        [buttonText]="'18 y 19 OCT / RESERVAR AHORA'"
        [subtitle]="'Tu momento es ahora'"
        sectionId="reservar"
      /> -->    <div class="media-block" id="community-section">
            <div class="media-content">
         
              <div class="media-text">
                <h3 class="media-title1">
                  Soy Caredy y por más de dos décadas fui líder corporativa
                </h3>
                <div class="media-description1">
                  <p>
                  donde dirigí áreas como cadena de suministro, comercial, manufactura y recursos humanos. Tras renunciar a esa vida, emprendí un viaje de transformación personal que me llevó de la India al Osho Center, a retiros con Joe Dispenza y Diego Dreyfus. Más adelante viajé a Kazajistán para convertirme en entrenadora del método INTIMIFLEX y comencé mis estudios de placer y sexualidad femenina con Bibi Brzozka. Ese camino despertó en mí una transformación profunda que hoy comparto con mujeres que desean conectar con su energía femenina para liberar su poder interior.
                  </p>
             
                </div>
              </div>
                   <div class="media-image">
                <!-- Aquí va imagen de círculo de mujeres -->
                 <div class="responsive-height">
            
                  <app-optimized-image
                [config]="{
                  src: 'assets/images/about/fotos-libdo3.png',
                  alt: 'test-photo',
                  width: 650,
                  height: 650
                }"  
              >
              </app-optimized-image>
               
                 </div>
              </div>
            </div>
            
          </div>

      <!-- Quote Section -->
      <section class="quote-section">
        <div class="container">
          <div class="quote-content">
            <blockquote class="main-quote">
              Hemos vivido reprimiendo nuestra energía sexual femenina y con
              esto bloqueando nuestra posibilidad de despertar nuestro inmenso
              poder. Nuestro poder para crear, manifestar, disfrutar, conectar
              contigo y con todo lo que resuena para ti.
            </blockquote>
        
          </div>
        </div>
      </section>

    
        
    </div>
  `,
  styles: [
    `
      .landing-page {
        background: var(--bg-primary);
        color: var(--text-primary);
        
      }

      /* Separator Section */
      .separator-section {
        padding: 4rem 0;
        background: linear-gradient(
          135deg,
          rgba(255, 255, 255, 1) 100%,
          rgb(255, 255, 255,1) 100%
        );
        text-align: center;
      }

      .separator-content {
        max-width: 1800px;
        margin: 0 auto;
      }

      .separator-title {
        font-size: clamp(1.8rem, 4vw, 2.5rem);
        font-weight: var(--font-weight-bold);
        color: var(--text-primary);
        margin-bottom: 1rem;
        line-height: 1.3;
      }

      .separator-subtitle {
        font-size: 1.2rem;
        color: var(--accent-green);
        font-weight: var(--font-weight-medium);
        margin: 0;
      }

      /* Media Section */
      .media-section {
        padding: 6rem 0;
      }

      .media-block {
        margin: .5rem;
      }

      .media-block:last-child {
        margin-bottom: 0;
      }

      .media-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: center;
      }

\

@media (max-width: 767px) {
  .responsive-height {
    height: 250px; /* Mobile */
    min-height: 150px;
    margin-bottom: 12rem;
  }
}

      .media-block.reverse .media-content {
        direction: rtl;
      }

      .media-block.reverse .media-text,
      .media-block.reverse .media-image {
        direction: ltr;
      }

      @media (max-width: 968px) {
        .media-content {
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .media-block.reverse .media-content {
          direction: ltr;
        }
      }

      .media-title {
        font-size: clamp(2.8rem, 5vw, 2.7rem);
        font-weight: var(--font-weight-bold);
        color: var(--text-primary);
        margin-bottom: 1.7rem;
        margin-top: 3rem;
        margin-left: 4.9rem;
        line-height: 1.2;
      }

        .media-title1 {
        font-size: clamp(2.8rem, 5vw, 2.7rem);
        font-weight: var(--font-weight-bold);
        color: var(--text-primary);
margin-bottom: 1.7rem;
        line-height: 1.2;
        text-align: center;
      }

      .media-description {
        font-size: 1.5rem;
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.9);
        margin-left: 2.2rem;
        text-align: justify;
      }

       .media-description1 {
        font-size: 1.2rem;
        line-height: 1.7;
        color: rgba(255, 255, 255, 0.9);
        justify-content: center;
        margin-left: 2rem;
        text-align: justify;
      }


      .media-description p {
        margin-bottom: 1rem;
      }

      .media-description strong {
        color: var(--accent-green);
      }

      /* Benefits List */
      .benefits-list {
        list-style: none;
        padding: 0;
        margin: 1.5rem 0;
      }

      .benefit-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: var(--radius-lg);
        border-left: 3px solid var(--accent-pink);
      }

      .benefit-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
        margin-top: 0.2rem;
      }

      /* Image Placeholders */
      .image-placeholder {
        min-height: 300px;
        border-radius: var(--radius-xl);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 2rem;
        border: 2px dashed;
      }

      .image-placeholder.breathwork {
        background: linear-gradient(
          135deg,
          rgba(1, 196, 231, 0.2) 0%,
          rgba(46, 248, 160, 0.2) 100%
        );
        border-color: var(--accent-cyan);
      }

      .image-placeholder.movement {
        background: linear-gradient(
          135deg,
          rgba(196, 1, 226, 0.2) 0%,
          rgba(248, 45, 151, 0.2) 100%
        );
        border-color: var(--accent-pink);
      }

      .image-placeholder.community {
        background: linear-gradient(
          135deg,
          rgba(46, 248, 160, 0.2) 0%,
          rgba(255, 5, 52, 0.2) 100%
        );
        border-color: var(--accent-green);
      }

      .placeholder-text {
        font-size: 1.2rem;
        font-weight: var(--font-weight-semibold);
        margin-bottom: 0.5rem;
        display: block;
      }

      .placeholder-link {
        font-size: 0.9rem;
        opacity: 0.8;
        margin: 0;
      }

      /* Quote Section */
      .quote-section {
        padding: 6rem 0;
        margin: 0 2rem;
        background: linear-gradient(
          135deg,
          rgba(46, 248, 160, 0.1) 0%,
          rgba(196, 1, 226, 0.1) 100%
        );
        text-align: center;
      }

      .quote-content {
        max-width: 900px;
        margin: 0 auto;
      }

      .main-quote {
        font-size: clamp(1.2rem, 3vw, 1.5rem);
        line-height: 1.6;
        color: rgba(255, 255, 255, 0.9);
        font-style: italic;
        margin: 0 0 2rem 0;
        position: relative;
        padding: 2rem;
      }

      .main-quote::before,
      .main-quote::after {
        content: '"';
        font-size: 4rem;
        color: var(--accent-purple);
        position: absolute;
        font-family: serif;
      }

      .main-quote::before {
        top: 0;
        left: 0;
      }

      .main-quote::after {
        bottom: 0;
        right: 0;
      }

      .quote-author {
        font-size: 1.1rem;
        color: var(--accent-green);
        font-weight: var(--font-weight-semibold);
        font-style: normal;
      }

      /* Responsive adjustments */
    
      /* Methodology Section */
    .methodology-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, 
        rgba(1, 196, 231, 0.05) 0%, 
        rgba(196, 1, 226, 0.05) 100%);
    }

    .methodology-header {
      text-align: center;
      margin-bottom: 8rem;
      font-size: 1.8rem;
    }

    .section-subtitle {
      font-size: 1.7rem;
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
      font-size: 2.5rem;
      margin-bottom: 1.5rem;
      display: block;
    }

    .method-title {
      font-size: 2.5rem;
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
      font-size: 1.5rem;
    }

    .method-benefits li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--accent-green);
      font-weight: bold;
    }
    @media (max-width: 768px) {

      .section-2{
        width: 100%;
        height: auto;
      }
        .separator-content
        .separator-section,
        .media-section,
        .quote-section {
          padding: 4rem 0;
        }

     

        .media-block {
          margin-bottom: 4rem;
        }

        .image-placeholder {
          min-height: 150px;
          padding: 1.5rem;
        }

          .media-description {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-size: 1.5rem;
          line-height: 1.5;
          text-align: center;
    
        }
      .benefit-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.5rem;
        margin-left: -1.5rem;

      }

      .media-title {
        margin-bottom: .5rem;
        margin-left: 1rem;
        line-height: 1.1;
        text-align: center;
      }

      .media-title1 {
        margin-top: 1.5rem;
       
      }
      .media-description1 {
        display: flex;
        flex-direction: column;
       font-size: 1.3rem;
        line-height: 1.5;
        text-align: justify;
        padding: 1rem;
        margin-left: 0;
  
      }
      .method-title {
      font-size: 2.3rem;
    
    }


      }
    `,
  ],
})
export class LandingPage {
  // Angular 20: Podríamos usar signals aquí si necesitáramos estado reactivo
}
