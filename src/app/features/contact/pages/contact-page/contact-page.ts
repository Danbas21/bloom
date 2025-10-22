// ===== src/app/features/contact/pages/contact-page/contact-page.ts =====
import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavigationComponent, ButtonComponent, LoaderComponent } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';
import { ContactService } from '@core/application';
import { BloomValidators } from '@shared/utils';

@Component({
  selector: 'bloom-contact-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavigationComponent,
    ButtonComponent,
    ScrollRevealDirective
],
  template: `
    <div class="contact-page">
      <bloom-navigation />
      
      <main class="contact-content">
        <!-- Hero Section -->
        <section class="contact-hero">
          <div class="container">
            <div class="hero-content" bloomScrollReveal="fadeIn">
              <h1 class="page-title">Contacto</h1>
              <p class="hero-subtitle">
                ¿Tienes preguntas sobre nuestros talleres? ¿Quieres saber más sobre 
                el método LIBDO? Estamos aquí para ayudarte en tu proceso de transformación.
              </p>
            </div>
          </div>
        </section>

        <!-- Contact Section -->
        <section class="contact-section">
          <div class="container">
            <div class="contact-layout">
              <!-- Contact Form -->
              <div class="form-section" bloomScrollReveal="slideLeft">
                <h2 class="form-title">Envíanos un mensaje</h2>
                
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
                  <!-- Name Field -->
                  <div class="form-group">
                    <label for="name" class="form-label">Nombre completo *</label>
                    <input
                      type="text"
                      id="name"
                      formControlName="name"
                      class="form-input"
                      [class.error]="isFieldInvalid('name')"
                      placeholder="Tu nombre completo"
                    >
                    @if (isFieldInvalid('name')) {
                      <span class="error-message">El nombre es requerido</span>
                    }
                  </div>

                  <!-- Email Field -->
                  <div class="form-group">
                    <label for="email" class="form-label">Email *</label>
                    <input
                      type="email"
                      id="email"
                      formControlName="email"
                      class="form-input"
                      [class.error]="isFieldInvalid('email')"
                      placeholder="tu@email.com"
                    >
                    @if (isFieldInvalid('email')) {
                      <span class="error-message">
                        @if (contactForm.get('email')?.errors?.['required']) {
                          El email es requerido
                        } @else if (contactForm.get('email')?.errors?.['email']) {
                          Ingresa un email válido
                        }
                      </span>
                    }
                  </div>

                  <!-- Phone Field -->
                  <div class="form-group">
                    <label for="phone" class="form-label">Teléfono</label>
                    <input
                      type="tel"
                      id="phone"
                      formControlName="phone"
                      class="form-input"
                      [class.error]="isFieldInvalid('phone')"
                      placeholder="+52 55 1234 5678"
                    >
                    @if (isFieldInvalid('phone')) {
                      <span class="error-message">Ingresa un número de teléfono válido</span>
                    }
                  </div>

                  <!-- Message Field -->
                  <div class="form-group">
                    <label for="message" class="form-label">Mensaje *</label>
                    <textarea
                      id="message"
                      formControlName="message"
                      class="form-textarea"
                      [class.error]="isFieldInvalid('message')"
                      placeholder="Cuéntanos en qué te podemos ayudar..."
                      rows="5"
                    ></textarea>
                    @if (isFieldInvalid('message')) {
                      <span class="error-message">
                        @if (contactForm.get('message')?.errors?.['required']) {
                          El mensaje es requerido
                        } @else if (contactForm.get('message')?.errors?.['minWords']) {
                          El mensaje debe tener al menos 5 palabras
                        }
                      </span>
                    }
                  </div>

                  <!-- Submit Button -->
                  <div class="form-actions">
                    <bloom-button
                      type="submit"
                      variant="primary"
                      size="lg"
                      [fullWidth]="false"
                      [loading]="contactService.isLoading()"
                      [disabled]="contactForm.invalid || !contactService.canSubmit()"
                    >
                      Enviar mensaje
                    </bloom-button>
                    
                    @if (!contactService.canSubmit()) {
                      <p class="cooldown-message">
                        Puedes enviar otro mensaje en unos minutos
                      </p>
                    }
                  </div>
                </form>

                <!-- Success/Error Messages -->
                @if (submissionResult()) {
                  <div class="submission-result" 
                       [class.success]="submissionResult()!.success"
                       [class.error]="!submissionResult()!.success">
                    <div class="result-icon">
                      @if (submissionResult()!.success) {
                        ✅
                      } @else {
                        ❌
                      }
                    </div>
                    <div class="result-text">
                      @if (submissionResult()!.success) {
                        <h3>¡Mensaje enviado exitosamente!</h3>
                        <p>Gracias por contactarnos. Te responderemos pronto.</p>
                      } @else {
                        <h3>Error al enviar el mensaje</h3>
                        <p>{{ submissionResult()!.error || 'Por favor, inténtalo de nuevo.' }}</p>
                      }
                    </div>
                  </div>
                }
              </div>

              <!-- Contact Info -->
              <div class="info-section" bloomScrollReveal="slideRight">
                <h2 class="info-title">Otras formas de contacto</h2>
                
                <div class="contact-methods">
                  <div class="contact-method">
                    <div class="method-icon">📧</div>
                    <div class="method-content">
                      <h3 class="method-title">Email</h3>
                      <p class="method-text">hola@bloom-energia.com</p>
                      <span class="method-note">Respuesta en 24-48 horas</span>
                    </div>
                  </div>

                  <div class="contact-method">
                    <div class="method-icon">📱</div>
                    <div class="method-content">
                      <h3 class="method-title">WhatsApp</h3>
                      <p class="method-text">+52 55 1234 5678</p>
                      <span class="method-note">Respuesta inmediata</span>
                    </div>
                  </div>

                  <div class="contact-method">
                    <div class="method-icon">📍</div>
                    <div class="method-content">
                      <h3 class="method-title">Ubicación</h3>
                      <p class="method-text">Ciudad de México, CDMX</p>
                      <span class="method-note">Talleres presenciales</span>
                    </div>
                  </div>

                  <div class="contact-method">
                    <div class="method-icon">📅</div>
                    <div class="method-content">
                      <h3 class="method-title">Próximo Taller</h3>
                      <p class="method-text">18 y 19 de Octubre</p>
                      <span class="method-note">Plazas limitadas</span>
                    </div>
                  </div>
                </div>

                <!-- Social Links -->
                <div class="social-section">
                  <h3 class="social-title">Síguenos en redes</h3>
                  <div class="social-links">
                    <a href="#" class="social-link instagram">
                      <i class="fab fa-instagram"></i>
                      <span>@bloom_energia</span>
                    </a>
                    <a href="#" class="social-link facebook">
                      <i class="fab fa-facebook"></i>
                      <span>Bloom Energía</span>
                    </a>
                    <a href="#" class="social-link youtube">
                      <i class="fab fa-youtube"></i>
                      <span>Bloom Canal</span>
                    </a>
                  </div>
                </div>

                <!-- FAQ Quick Links -->
                <div class="faq-section">
                  <h3 class="faq-title">Preguntas frecuentes</h3>
                  <div class="faq-links">
                    <a href="#" class="faq-link">¿Qué incluye el taller?</a>
                    <a href="#" class="faq-link">¿Es necesaria experiencia previa?</a>
                    <a href="#" class="faq-link">¿Hay límite de edad?</a>
                    <a href="#" class="faq-link">¿Qué debo llevar?</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .contact-page {
      background: var(--bg-primary);
      color: var(--text-primary);
      min-height: 100vh;
    }

    .contact-content {
      padding-top: 80px;
    }

    /* Hero Section */
    .contact-hero {
      padding: 4rem 0 6rem;
      background: linear-gradient(135deg, 
        rgba(1, 196, 231, 0.1) 0%, 
        rgba(196, 1, 226, 0.1) 100%);
      text-align: center;
    }

    .page-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: var(--font-weight-extrabold);
      margin-bottom: 2rem;
      line-height: 1.1;
      background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-subtitle {
      font-size: clamp(1.1rem, 2.5vw, 1.3rem);
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.9);
      max-width: 700px;
      margin: 0 auto;
    }

    /* Contact Section */
    .contact-section {
      padding: 6rem 0;
    }

    .contact-layout {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 4rem;
      align-items: start;
    }

    @media (max-width: 968px) {
      .contact-layout {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
    }

    /* Form Section */
    .form-section {
      background: linear-gradient(135deg, 
        rgba(255, 255, 255, 0.05) 0%, 
        rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-2xl);
      padding: 3rem;
    }

    .form-title {
      font-size: 2rem;
      font-weight: var(--font-weight-bold);
      color: var(--text-primary);
      margin-bottom: 2rem;
      text-align: center;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-label {
      font-weight: var(--font-weight-medium);
      color: var(--accent-cyan);
      font-size: 1rem;
    }

    .form-input,
    .form-textarea {
      background: rgba(255, 255, 255, 0.08);
      border: 2px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-lg);
      padding: 1rem;
      font-family: var(--font-family);
      font-size: 1rem;
      color: var(--text-primary);
      transition: all var(--transition-normal);
      resize: vertical;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

    .form-input:focus,
    .form-textarea:focus {
      outline: none;
      border-color: var(--accent-purple);
      background: rgba(255, 255, 255, 0.12);
      box-shadow: 0 0 0 3px rgba(196, 1, 226, 0.2);
    }

    .form-input.error,
    .form-textarea.error {
      border-color: var(--accent-red);
      box-shadow: 0 0 0 3px rgba(255, 5, 52, 0.2);
    }

    .error-message {
      color: var(--accent-red);
      font-size: 0.875rem;
      font-weight: var(--font-weight-medium);
    }

    .form-actions {
      margin-top: 1rem;
      text-align: center;
    }

    .cooldown-message {
      color: var(--accent-green);
      font-size: 0.9rem;
      margin-top: 1rem;
      margin-bottom: 0;
    }

    /* Submission Result */
    .submission-result {
      margin-top: 2rem;
      padding: 2rem;
      border-radius: var(--radius-xl);
      display: flex;
      align-items: center;
      gap: 1rem;
      animation: slideInUp 0.5s ease-out;
    }

    .submission-result.success {
      background: linear-gradient(135deg, 
        rgba(46, 248, 160, 0.2) 0%, 
        rgba(1, 196, 231, 0.2) 100%);
      border: 1px solid var(--accent-green);
    }

    .submission-result.error {
      background: linear-gradient(135deg, 
        rgba(255, 5, 52, 0.2) 0%, 
        rgba(196, 1, 226, 0.2) 100%);
      border: 1px solid var(--accent-red);
    }

    .result-icon {
      font-size: 2rem;
      flex-shrink: 0;
    }

    .result-text h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.2rem;
      font-weight: var(--font-weight-semibold);
    }

    .result-text p {
      margin: 0;
      opacity: 0.9;
    }

    /* Info Section */
    .info-section {
      display: flex;
      flex-direction: column;
      gap: 2.5rem;
    }

    .info-title {
      font-size: 1.8rem;
      font-weight: var(--font-weight-bold);
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .contact-methods {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .contact-method {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.5rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: all var(--transition-normal);
    }

    .contact-method:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }

    .method-icon {
      font-size: 1.8rem;
      flex-shrink: 0;
      margin-top: 0.2rem;
    }

    .method-content {
      flex: 1;
    }

    .method-title {
      font-size: 1.1rem;
      font-weight: var(--font-weight-semibold);
      color: var(--accent-green);
      margin: 0 0 0.25rem 0;
    }

    .method-text {
      font-size: 1rem;
      color: var(--text-primary);
      margin: 0 0 0.25rem 0;
    }

    .method-note {
      font-size: 0.875rem;
      color: rgba(255, 255, 255, 0.7);
    }

    /* Social Section */
    .social-section {
      padding: 2rem;
      background: linear-gradient(135deg, 
        rgba(196, 1, 226, 0.1) 0%, 
        rgba(248, 45, 151, 0.1) 100%);
      border-radius: var(--radius-xl);
      border: 1px solid rgba(196, 1, 226, 0.2);
    }

    .social-title {
      font-size: 1.3rem;
      font-weight: var(--font-weight-semibold);
      color: var(--accent-pink);
      margin-bottom: 1.5rem;
      text-align: center;
    }

    .social-links {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .social-link {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: var(--radius-lg);
      color: var(--text-primary);
      text-decoration: none;
      transition: all var(--transition-normal);
    }

    .social-link:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateX(5px);
    }

    .social-link i {
      font-size: 1.5rem;
      width: 24px;
      text-align: center;
    }

    .social-link.instagram:hover i { color: #E4405F; }
    .social-link.facebook:hover i { color: #1877F2; }
    .social-link.youtube:hover i { color: #FF0000; }

    /* FAQ Section */
    .faq-section {
      padding: 2rem;
      background: linear-gradient(135deg, 
        rgba(1, 196, 231, 0.1) 0%, 
        rgba(46, 248, 160, 0.1) 100%);
      border-radius: var(--radius-xl);
      border: 1px solid rgba(1, 196, 231, 0.2);
    }

    .faq-title {
      font-size: 1.3rem;
      font-weight: var(--font-weight-semibold);
      color: var(--accent-cyan);
      margin-bottom: 1.5rem;
      text-align: center;
    }

    .faq-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .faq-link {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      transition: all var(--transition-normal);
      border-left: 3px solid transparent;
    }

    .faq-link:hover {
      background: rgba(255, 255, 255, 0.05);
      border-left-color: var(--accent-cyan);
      color: var(--text-primary);
      padding-left: 1.25rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .contact-hero,
      .contact-section {
        padding: 3rem 0;
      }

      .form-section {
        padding: 2rem;
      }

      .contact-layout {
        gap: 2rem;
      }

      .info-section {
        gap: 2rem;
      }

      .social-links,
      .faq-links {
        gap: 0.75rem;
      }
    }

    /* Loading state */
    .form-group.loading .form-input,
    .form-group.loading .form-textarea {
      opacity: 0.7;
      pointer-events: none;
    }
  `]
})
export class ContactPage {
  private readonly fb = inject(FormBuilder);
  protected readonly contactService = inject(ContactService);

  // Angular 20: Signals for reactive state
  private readonly submissionResultSignal = signal<{ success: boolean; error?: string } | null>(null);
  readonly submissionResult = this.submissionResultSignal.asReadonly();

  // Reactive form
  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), BloomValidators.noSpecialChars]],
    email: ['', [Validators.required, BloomValidators.email]],
    phone: ['', [BloomValidators.phone]], // Optional field
    message: ['', [Validators.required, Validators.minLength(10), BloomValidators.minWords(5), BloomValidators.maxWords(500)]]
  });

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.contactForm.valid && this.contactService.canSubmit()) {
      const formData = this.contactForm.value;
      
      this.contactService.submitContact(formData).subscribe({
        next: (result) => {
          if (result.success) {
            this.submissionResultSignal.set({ success: true });
            this.contactForm.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
              this.submissionResultSignal.set(null);
            }, 5000);
          } else {
            this.submissionResultSignal.set({ 
              success: false, 
              error: result.error || 'Error al enviar el mensaje' 
            });
          }
        },
        error: (error) => {
          this.submissionResultSignal.set({ 
            success: false, 
            error: 'Error de conexión. Por favor, inténtalo de nuevo.' 
          });
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }
}
