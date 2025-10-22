// ===== src/app/features/landing/components/central-section/central-section.ts =====
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  OptimizedImage } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';

@Component({
  selector: 'bloom-central-section',
  standalone: true,
  imports: [
    CommonModule,

    ScrollRevealDirective,
    OptimizedImage,
  ],
  template: `
    <section class="central-section">
        <section class="separator-section">
        <div class="container">
         <img class= "section-1" src="assets/images/hero/section1.svg" alt="" width="70%" height="60%"/>

            
          <!-- <div class="separator-content">
               <h2 class="section-title">
                Reconecta con tu
                <span class="highlight">Poder Interior</span>
              </h2>

              <div class="main-text">
                <p>
                  La conexión con nuestra energía sexual libera nuestro poder,
                  pero muchas veces se bloquea por lo que pensamos, sentimos o
                  vivimos.
                </p>

                <p class="emphasize">
                  Responde este test y descubre si este entrenamiento es para
                  ti:
                </p>
              </div> -->
          <!-- </div> -->
        </div>
      </section>
      <h3 class="questions-title">
                  ¿Te identificas con alguna de estas situaciones?
                </h3>
      <div class="container">
        <div class="section-layout">

           
          <!-- Text Content -->
          <div class="text-content" bloomScrollReveal="slideLeft">
            
            <div class="content-wrapper">
         

              <!-- Questions List -->
              <div class="questions-container">
             

                <ul class="questions-list">
                  @for (question of questions(); track question.id) {
                  <li
                    class="question-item"
                    bloomScrollReveal="slideUp"
                    [delay]="question.id * 100"
                  >
                    <div class="question-icon">{{ question.icon }}</div>
                    <span class="question-text">{{ question.text }}</span>
                  </li>
                  }
                </ul>
              </div>    

              <!-- Call to Action Text -->
           
            </div>

            
            
          </div>

          

          <!-- Test Section -->
          <!-- <div class="test-content" bloomScrollReveal="slideRight">
            <div class="test-card">
              <h3 class="test-title">Test de conexión con tu energía sexual</h3>

              <div class="test-questions">
                <div class="test-question">
                  <h4>¿Qué tan conectada estás contigo misma?</h4>
                  <div class="scale-indicator">
                    <div class="scale-line"></div>
                    <div class="scale-labels">
                      <span>Desconectada</span>
                      <span>Muy conectada</span>
                    </div>
                  </div>
                </div>

                <div class="test-question">
                  <h4>¿Estás lista para llevarlo al siguiente nivel?</h4>
                  <div class="scale-indicator">
                    <div class="scale-line"></div>
                    <div class="scale-labels">
                      <span>No estoy lista</span>
                      <span>Completamente lista</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="test-result">
                <div class="result-text">
                  <strong
                    >Conecta con tu energía, libera tu poder interior.</strong
                  >
                </div>

                <bloom-button
                  variant="primary"
                  size="sm"
                  [fullWidth]="false"
                  (clicked)="scrollToNextSection()"
                >
                  Descubre más sobre el método
                </bloom-button>
              </div>
            </div> -->
            <div class="image-container">
              <app-optimized-image
                [config]="{
                  src: 'assets/images/test.jpg',
                  alt: 'test-photo',
                  width: 500,
                  height: 500
                }"
              >
              </app-optimized-image>
            </div>
          </div>
          <div class="cta-text" bloomScrollReveal="fadeIn" [delay]="800">
                <p>
                  <strong class="highlight-0">Si contestaste  a cualquiera de las preguntas </strong> <br><br><span class="parrafo" >este curso es un llamado para ti: </span><strong class="highlight-1">un espacio
                  seguro, profundo y transformador </strong>  <strong class="highlight-2">para reconectar con tu
                  energía sexual, liberar tu poder interior y volver a sentirte
                  mujer plena, sensual y segura.</strong>
                </p>
              </div>
        </div>
      <!-- </div> -->
    </section>
  `,
  styles: [
    `
     .highlight-0 {
        margin: 0;
        font-size: 2.7rem;
        line-height: 1.9;
        color: rgba(255, 255, 255, 0.96);
        text-align: center;
        font-weight: var(--font-weight-bold);
        text-transform: uppercase;
      }

   .highlight-1 {
        margin: 0;
        font-size: 2.4rem;
        line-height: 1.3;
        color: rgba(255, 255, 255, 0.96);
        text-align: center;
        font-weight: var(--font-weight-bold);

      }

       .highlight-2 {
        margin: 0;
        font-size: 2.3rem;
        line-height: 1;
        color: rgba(243, 227, 9, 0.96);
        text-align: center;
        font-weight: var(--font-weight-bold);
      }

      .central-section {
        padding: 0rem 0;
        background: linear-gradient(
          135deg,
          rgba(1, 196, 231, 0.05) 0%,
          rgba(196, 1, 226, 0.05) 50%,
          rgba(46, 248, 160, 0.05) 100%
        );
      }

      .section-layout {
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: 4rem;
        align-items: start;
      }

 

      /* Text Content */
      .text-content {
        padding-right: 2rem;
      }

   
      .section-title {
        font-size: clamp(3.5rem, 6vw, 4.5rem);
        font-weight: var(--font-weight-bold);
        line-height: 1.2;
        margin-bottom: 2rem;
        color: rgba(0, 0, 0, 0.9);
      }

      .highlight {
        font-size: clamp(4rem, 7vw, 4rem);
        background: linear-gradient(
          135deg,
          var(--accent-purple),
          var(--accent-pink)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .main-text {
        font-size: 2rem;
        line-height: 1.7;
        margin-bottom: 2.5rem;
        color: rgba(59, 59, 59, 0.9);
      }

      .emphasize {
        color: rgba(145, 143, 235, 0.9) !important;
        font-weight: var(--font-weight-semibold);
        font-size: 2.2rem !important;
      }
      //centrar y ajustar la imagen

      .test-image {
        width: 100px;
        height: 100px;
        object-fit: contain;
      }

      .image-container {
        align-items: center;

        padding-top: 11rem;
      }

      /* Questions */
      .questions-container {
        margin: 3rem 0;
        align-items: center;
        display: flex;
        flex-direction: column;
      }

      .questions-title {
        font-size: 1.9rem;
        font-weight: var(--font-weight-semibold);
        color: var(--accent-cyan);
        margin-left: 16rem;
        margin-top: 2rem;
        alingfn-text: center;
      
      }

      .questions-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .question-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: var(--radius-lg);
        border-left: 3px solid var(--accent-pink);
        transition: all var(--transition-normal);
      }

      .question-item:hover {
        background: rgba(255, 255, 255, 0.08);
        transform: translateX(5px);
      }

      .question-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
        margin-top: 0.2rem;
      }

      .question-text {
        font-size: 1.5rem;
        line-height: 1.6;
        color: rgba(255, 255, 255, 0.9);
      }

      .cta-text {
        background: linear-gradient(
          135deg,
          rgba(220, 22, 250, 1) 0%,
          rgba(248, 136, 198, 0.97) 100%,
          rgba(229, 169, 235, 0.88) 100%
        );
        padding: 2rem ;
        border-radius: var(--radius-xl);
        border: 1px solid rgba(196, 1, 226, 0.3);
        margin-top: 2rem ;
        margin-bottom: 2rem;


      }

      .cta-text p {
        margin: 0;
        font-size: 1.9rem;
        line-height: 0.5;
        color: rgba(255, 255, 255, 0.9);
        text-align: center;
      }

   
      /* Test Section */
      .test-card {
        background: linear-gradient(
          135deg,
          rgba(255, 255, 255, 0.05) 0%,
          rgba(255, 255, 255, 0.02) 100%
        );
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: var(--radius-2xl);
        padding: 2.5rem;
        text-align: center;
        position: sticky;
        top: 2rem;
      }

      .test-title {
        font-size: 1.5rem;
        font-weight: var(--font-weight-bold);
        color: var(--accent-cyan);
        margin-bottom: 2rem;
        line-height: 1.3;
      }

      .test-questions {
        margin: 2rem 0;
      }

      .test-question {
        margin-bottom: 2rem;
      }

      .test-question h4 {
        font-size: 1.1rem;
        font-weight: var(--font-weight-medium);
        color: var(--text-primary);
        margin-bottom: 1rem;
        line-height: 1.4;
      }

      .scale-indicator {
        margin: 1rem 0;
      }

      .scale-line {
        height: 4px;
        background: linear-gradient(
          135deg,
          var(--accent-red),
          var(--accent-green)
        );
        border-radius: 2px;
        margin-bottom: 0.5rem;
        position: relative;
      }

      .scale-line::after {
        content: '';
        position: absolute;
        top: -4px;
        right: 20%;
        width: 12px;
        height: 12px;
        background: var(--accent-green);
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(46, 248, 160, 0.5);
      }

      .scale-labels {
        display: flex;
        justify-content: space-between;
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.7);
      }

      .test-result {
        margin-top: 2.5rem;
        padding-top: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }

      .result-text {
        font-size: 1.2rem;
        font-weight: var(--font-weight-semibold);
        color: var(--accent-pink);
        margin-bottom: 1.5rem;
        line-height: 1.4;
      }

      .separator-section {
        padding: 1rem 0;
        background: linear-gradient(
          135deg,
          rgba(255, 255, 255, 1) 0%,
          rgba(243, 243, 243, 0.96) 100%
        );
        text-align: center;
      }
      @media (max-width: 767px) {
       
       .section-layout {
         display: flex;
         flex-direction: column;
        text-align: center;
        margin-left: 2rem;
       }
       .questions-title{
        margin:1rem;
        text-align: center;
       }

       .question-item{
        display: flex;
        flex-direction: column;
        text-align: center;
        align-items: center;
       }
       .section-1{
        width: 100%;
        height: auto;
       }

       .image-container{
        padding-top: 0.5rem;
        margin-bottom: 2rem;
        margin-left: -2rem;
       }
       .cta-text {
        margin: 1rem;
        padding: 1rem ;
        border-radius: var(--radius-xl);
        border: 1px solid rgba(196, 1, 226, 0.3);
   


      }

       .highlight-0{
  
        font-size: 2.2rem;
        line-height: 1.3;
        text-align: center;
    
       }

        .highlight-1{
        font-size: 2rem;
        line-height: 1.5;
       }

        .highlight-2{
        font-size: 1.8rem;
        line-height: 1;
       }
       .parrafo{
        line-height: 1.2;
       }
       
     }


    `,
  ],
})
export class CentralSectionComponent {
  // Angular 20: Signal with questions data
  readonly questions = signal([
    {
      id: 1,
      icon: '💭',
      text: '¿Te sientes desconectada de tu cuerpo, atrapada en rutinas que no te permiten sentirte viva, ligera y llena de energía?',
    },
    {
      id: 2,
      icon: '🌟',
      text: '¿Quieres más, porque estás segura que debe haber otros caminos que no has explorado para tu placer?',
    },
    {
      id: 3,
      icon: '😴',
      text: 'El deseo sexual se ha apagado y a veces crees que "así es" después de cierta edad, de los hijos o del estrés diario.',
    },
    {
      id: 4,
      icon: '😔',
      text: 'Vives con culpas y tabúes sobre tu placer.',
    },
    {
      id: 5,
      icon: '💔',
      text: 'Tu relación de pareja está apagada, sin chispa, y no sabes cómo volver a sentirte deseada.',
    },
   
  ]);

  scrollToNextSection(): void {
    const element = document.querySelector('.media-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
