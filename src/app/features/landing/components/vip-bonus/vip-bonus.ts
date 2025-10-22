// ===== src/app/features/landing/components/vip-bonus/vip-bonus.ts =====
import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  OptimizedImage } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';

@Component({
  selector: 'bloom-vip-bonus',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, OptimizedImage],
  template: `
    <section class="vip-bonus-section">
      <div class="container">
        <div class="vip-card" bloomScrollReveal="slideUp">
          <div class="vip-header">
            <div class="vip-badge">
              <span class="badge-text">BONO VIP</span>
              <div class="badge-glow"></div>
            </div>
            <h2 class="vip-title">
              Acceso Exclusivo al material del Taller
            </h2>
          </div>

          <div class="vip-content">
            <div class="vip-image">
              <!-- Aquí va la imagen del bono VIP -->
               <div class="responsive-height">
              <app-optimized-image
              
                [config]="{
                  src: 'assets/images/bono.jpg',
                  alt: 'bono-photo',
                  width: 950,
                  height: 550
                }"
              >
              </app-optimized-image>
              </div>
            </div>
          </div>
            <div class="vip-description">
              <h3 class="description-title">¿Qué incluye tu acceso VIP?</h3>
              
              <ul class="benefits-list">
                <li class="benefit-item">
                  <div class="benefit-icon">🎥</div>
                  <div class="benefit-text">
                    <strong>Acceso Exclusivo al Contenido</strong>
                    <span>Todos los movimientos que aprenderás durante el taller presencial</span>
                  </div>
                </li>
                
                <li class="benefit-item">
                  <div class="benefit-icon">💕</div>
                  <div class="benefit-text">
                    <strong>Aplicación de Pareja</strong>
                    <span>Ejercicios especiales para compartir con tu pareja</span>
                  </div>
                </li>
                
                <li class="benefit-item">
                  <div class="benefit-icon">🧘‍♀️</div>
                  <div class="benefit-text">
                    <strong>Meditaciones Guiadas</strong>
                    <span>Para continuar con tu práctica y transformación personal</span>
                  </div>
                </li>
                
                <li class="benefit-item">
                  <div class="benefit-icon">📱</div>
                  <div class="benefit-text">
                    <strong>Acceso Ilimitado</strong>
                    <span>Disponible 24/7 desde cualquier dispositivo</span>
                  </div>
                </li>
              </ul>

              <div class="value-proposition">
                <p class="value-text">
                  <strong>Valor especial:</strong> Este contenido exclusivo te permitirá 
                  continuar tu transformación desde casa y llevarlo al siguiente nivel 
                  con tu pareja.
                </p>
              </div>
            </div>
          

          <div class="vip-cta">
         
            <a href="/checkout" class="mobile-cta-button" (click)="closeMobileMenu()">
              Reservar Ahora
            </a>
            <p class="cta-note">
              El acceso VIP se incluye automáticamente con tu reserva del taller presencial
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`

   .mobile-cta-button {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      color: white;
      padding: 1rem 2rem;
      border-radius: var(--radius-full);
      text-decoration: none;
      font-weight: var(--font-weight-semibold);
      font-size: 1rem;
      display: block;
      text-align: center;
      transition: all var(--transition-normal);
      box-shadow: 0 8px 25px rgba(196, 1, 226, 0.3);
    }

    .mobile-cta-button:hover {
      background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(196, 1, 226, 0.4);
    }


    .vip-bonus-section {
      padding: 6rem 0;
      background: radial-gradient(ellipse at center, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(0, 0, 0, 0.8) 70%);
      position: relative;
      overflow: hidden;
    }

    .vip-bonus-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23c501e2" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
      pointer-events: none;
    }

    .vip-card {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.1) 0%, 
        rgba(255, 255, 255, 0.05) 100%);
      backdrop-filter: blur(20px);
      border: 2px solid;
      border-image: linear-gradient(135deg, var(--accent-purple), var(--accent-pink)) 1;
      border-radius: var(--radius-2xl);
      padding: 3rem;
      position: relative;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(196, 1, 226, 0.2);
    }

    .vip-card::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: conic-gradient(from 0deg at 50% 50%, 
        var(--accent-purple) 0deg, 
        var(--accent-pink) 120deg, 
        var(--accent-cyan) 240deg, 
        var(--accent-purple) 360deg);
      opacity: 0.1;
      animation: rotate 20s linear infinite;
      pointer-events: none;
    }

    .vip-header {
      text-align: center;
      margin-bottom: 3rem;
      position: relative;
      z-index: 1;
    }

    .vip-badge {
      display: inline-block;
      position: relative;
      margin-bottom: 1.5rem;
    }

    .badge-text {
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      color: white;
      padding: 0.75rem 2rem;
      border-radius: var(--radius-full);
      font-weight: var(--font-weight-bold);
      font-size: 2.1rem;
      letter-spacing: 0.1em;
      position: relative;
      z-index: 1;
    }

    .responsive-height {
  height: 550px;
  align-items: center; /* Desktop por defecto */
}

@media (max-width: 767px) {
  .responsive-height {
    height: 150px; /* Mobile */
  }
}

    .badge-glow {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      border-radius: var(--radius-full);
      blur: 10px;
      opacity: 0.5;
      animation: pulse 2s infinite;
    }

    .vip-title {
      font-size: clamp(2rem, 4vw, 2.8rem);
      font-weight: var(--font-weight-bold);
      background: linear-gradient(135deg, var(--accent-green), var(--accent-cyan));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.2;
      margin: 0;
    }

    .vip-content {
      display: flex;
      grid-template-columns: 1fr 1.5fr;
      gap: 3rem;
      margin-bottom: 3rem;
      position: relative;
      z-index: 1;
      align-items: center;
      justify-content: center;
    }

    @media (max-width: 968px) {
      .vip-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    .vip-image {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .image-placeholder {
      background: linear-gradient(135deg, 
        rgba(46, 248, 160, 0.2) 0%, 
        rgba(1, 196, 231, 0.2) 100%);
      border: 2px dashed var(--accent-green);
      border-radius: var(--radius-xl);
      padding: 2rem;
      text-align: center;
      width: 100%;
      min-height: 250px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .image-text {
      font-size: 2.5rem;
      color: var(--accent-green);
      font-weight: var(--font-weight-semibold);
      margin-bottom: 1rem;
    }

    .image-note {
      color: rgba(255, 255, 255, 0.8);
      font-size: 2.9rem;
      line-height: 1.4;
      margin: 0;
    }

    .description-title {
      font-size: 2.5rem;
      font-weight: var(--font-weight-semibold);
      color: var(--text-primary);
      margin-bottom: 2rem;
    }

    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 0 0 2rem 0;
    }

    .benefit-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-lg);
      border-left: 3px solid var(--accent-cyan);
      transition: all var(--transition-normal);
    }

    .benefit-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateX(5px);
    }

    .benefit-icon {
      font-size: 2.5rem;
      flex-shrink: 0;
      margin-top: 0.25rem;
    }

    .benefit-text {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .benefit-text strong {
      color: var(--accent-cyan);
      font-weight: var(--font-weight-semibold);
      font-size: 1.8rem;
    }

    .benefit-text span {
      color: rgba(255, 255, 255, 0.8);
      font-size: 1.7rem;
      line-height: 1.4;
    }

    .value-proposition {
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.15) 0%, 
        rgba(248, 45, 151, 0.15) 100%);
      border: 1px solid rgba(196, 1, 226, 0.3);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
    }

    .value-text {
      margin: 0;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.6;
      font-size: 1rem;
    }

    .value-text strong {
      color: var(--accent-pink);
    }

    .vip-cta {
      text-align: center;
      position: relative;
      z-index: 1;
      margin-top:2rem;
    }

    .cta-note {
      color: var(--accent-green);
      font-size: 0.9rem;
      font-weight: var(--font-weight-medium);
      margin-top: 1rem;
      margin-bottom: 0;
      line-height: 1.4;
    }

    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .benefit-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      .vip-card {
        padding: 2rem;
      }
      
      .vip-header {
        margin-bottom: 2rem;
      }
      
      .vip-content {
        margin-bottom: 2rem;
      }
    }
  `]
})
export class VipBonusComponent {

  private readonly isMobileMenuOpenSignal = signal(false);
  private readonly isScrolledSignal = signal(false);
   readonly isMobileMenuOpen = this.isMobileMenuOpenSignal.asReadonly();

  closeMobileMenu(): void {
    this.isMobileMenuOpenSignal.set(false);
    this.handleBodyScroll();
  }

  private handleBodyScroll(): void {
    if (typeof document !== 'undefined') {
      if (this.isMobileMenuOpen()) {
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
      } else {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
      }
    }
  }
  handleVipReservation(): void {
    // Scroll to main CTA or handle reservation
    const element = document.getElementById('reservar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  protected readonly ctaConfig = computed(() => ({
    text: '18 y 19 OCT / RESERVAR AHORA',
    
    isActive: true
  }));

   protected scrollToReservation(): void {
    const element = document.getElementById('reservar');
    element?.scrollIntoView({ behavior: 'smooth' });
  }
}