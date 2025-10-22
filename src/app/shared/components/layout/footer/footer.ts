// ===== src/app/shared/components/layout/footer/footer.ts =====
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'bloom-footer',
  imports: [CommonModule, RouterModule, FormsModule],

  template: `
    <footer class="footer">
      <div class="container">
        <!-- Footer principal -->
        <div class="footer-main">
          <!-- Logo y descripción -->
          <div class="footer-brand">
            <div class="brand-logo">
              <img 
  src="assets/images/logo.svg"  width="300" height="100"
  alt="Bloom Logo" 
>
              
            </div>
            <div class="brand-tagline">Conecta con tu energía sexual</div>
            <p class="brand-description">
              Un movimiento de transformación para mujeres que quieren reconectar con su energía sexual, 
              liberar su poder interior y sentirse plenas, sensuales y seguras.
            </p>
            <div class="social-links">
            

              <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
               
              
              <a href="https://www.instagram.com/bloom.latina" class="social-link" aria-label="Instagram" icon="instagram">
                <i class="fab fa-instagram"></i>
              </a>
              <a href="https://www.instagram.com/soycaredy" class="social-link" aria-label="Inst" icon="instagram">
                <i class="fab fa-instagram"></i>
              </a>
              
            </div>
          </div>

          <!-- Navegación -->
          <div class="footer-nav">
            <h3 class="nav-title">Navegación</h3>
            <ul class="nav-list">
              <li><a routerLink="/" class="nav-link">Inicio</a></li>
          
              <li><a routerLink="/que-es-bloom" class="nav-link">Qué es Bloom</a></li>
          
            </ul>
          </div>

          <!-- Información de contacto -->
          <div class="footer-contact">
            <h3 class="contact-title">Contacto</h3>
            <div class="contact-info">
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <span>hola@bloom-energia.com</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone"></i>
                <span>+52 (55) 1234-5678</span>
              </div>
              
            </div>
          </div>

          <!-- Newsletter -->
          <div class="footer-newsletter">
            <h3 class="newsletter-title">Mantente conectada</h3>
            <p class="newsletter-description">
              Recibe tips, inspiración y noticias sobre nuestros próximos talleres.
            </p>
            <form class="newsletter-form" (ngSubmit)="subscribeNewsletter()">
              <div class="input-group">
                <input 
                  type="email" 
                  placeholder="Tu email"
                  class="newsletter-input"
                  [(ngModel)]="newsletterEmail"
                  required
                >
                <button type="submit" class="newsletter-button">
                  <i class="fas fa-arrow-right"></i>
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Footer bottom -->
        <div class="footer-bottom">
          <div class="footer-bottom-content">
            <p class="copyright">
              © {{ currentYear }} Bloom. Todos los derechos reservados.
            </p>
            <div class="footer-links">
              <a href="/terminos-y-condiciones" class="footer-link">Términos y Condiciones</a>
              <a href="/aviso-de-privacidad" class="footer-link">Política de Privacidad</a>
              <a href="#" class="footer-link">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(135deg, #000000 0%, #1a0033 100%);
      color: var(--text-primary);
      padding: 4rem 0 2rem;
      margin-top: auto;
    }

    .footer-main {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 3rem;
      margin-bottom: 3rem;
    }

    @media (max-width: 768px) {
      .footer-main {
        grid-template-columns: 1fr;
        gap: 2rem;
        text-align: center;
      }
    }

    /* Brand Section */
    .footer-brand {
      max-width: 300px;
    }

    .brand-logo {
      display: flex;
      flex-direction: column;
      align-items: start;
      margin-bottom: 1rem;
      gap: 0.25rem;
      margin-left: -4rem;
    }

    .brand-name {
      font-size: 2rem;
      font-weight: var(--font-weight-bold);
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0;
    }

    .brand-tagline {
      font-size: 0.9rem;
      color: var(--accent-green);
      font-weight: var(--font-weight-medium);
      margin-top: 0.25rem;
    }

    .brand-description {
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 1.5rem;
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .social-link {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      color: var(--text-primary);
      text-decoration: none;
      transition: all var(--transition-normal);
    }

    .social-link:hover {
      background: var(--accent-purple);
      transform: translateY(-2px);
    }

    /* Navigation Section */
    .nav-title,
    .contact-title,
    .newsletter-title {
      font-size: 1.25rem;
      font-weight: var(--font-weight-semibold);
      margin-bottom: 1.5rem;
      color: var(--accent-green);
    }

    .nav-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .nav-list li {
      margin-bottom: 0.75rem;
    }

    .nav-link {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      transition: color var(--transition-normal);
    }

    .nav-link:hover {
      color: var(--accent-pink);
    }

    /* Contact Section */
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: rgba(255, 255, 255, 0.8);
    }

    .contact-item i {
      width: 20px;
      color: var(--accent-cyan);
    }

    /* Newsletter Section */
    .newsletter-description {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 1.5rem;
      line-height: 1.5;
    }

    .newsletter-form {
      margin-bottom: 1rem;
    }

    .input-group {
      display: flex;
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.2);
      transition: border-color var(--transition-normal);
    }

    .input-group:focus-within {
      border-color: var(--accent-purple);
    }

    .newsletter-input {
      flex: 1;
      padding: 0.75rem 1rem;
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: var(--text-primary);
      font-family: var(--font-family);
      outline: none;
    }

    .newsletter-input::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    .newsletter-button {
      padding: 0.75rem 1rem;
      background: linear-gradient(135deg, var(--accent-purple), var(--accent-pink));
      border: none;
      color: white;
      cursor: pointer;
      transition: background var(--transition-normal);
    }

    .newsletter-button:hover {
      background: linear-gradient(135deg, var(--accent-pink), var(--accent-purple));
    }

    /* Footer Bottom */
    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 2rem;
    }

    .footer-bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    @media (max-width: 768px) {
      .footer-bottom-content {
        flex-direction: column;
        text-align: center;
      }

      .brand-tagline {
      font-size: 0.9rem;
   margin-left: 5rem;
    }
    }

    .copyright {
      color: rgba(255, 255, 255, 0.6);
      margin: 0;
      font-size: 0.9rem;
    }

    .footer-links {
      display: flex;
      gap: 2rem;
    }

    @media (max-width: 768px) {
      .footer-links {
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      .brand-description {
        margin-left: 5rem;
      }
      .social-links {
        margin-left: 7rem;
      }
      .brand-logo {
        margin-left: 3rem;
      }
    }

    .footer-link {
      color: rgba(255, 255, 255, 0.6);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color var(--transition-normal);
    }

    .footer-link:hover {
      color: var(--accent-green);
    }
  `]
})
export class FooterComponent {
  newsletterEmail = '';
  currentYear = new Date().getFullYear();

  subscribeNewsletter(): void {
    if (this.newsletterEmail) {
      console.log('Newsletter subscription:', this.newsletterEmail);
      // Aquí integrarías con tu servicio de newsletter
      // Por ahora solo mostramos un mensaje
      alert('¡Gracias por suscribirte! Te mantendremos informada.');
      this.newsletterEmail = '';
    }
  }
}