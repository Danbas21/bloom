// ===== src/app/core/infrastructure/adapters/email.adapter.ts =====
import { Injectable } from '@angular/core';
import { Observable, from, map, catchError, throwError } from 'rxjs';
import { EmailRepository, EmailConfig } from '@core/domain';

//importar desde core -domian
import { ContactFormData } from '../../domain'
import { environment } from '../../../../environments/environment';

// Simulamos EmailJS para el desarrollo
declare global {
  interface Window {
    emailjs: any;
  }
}

@Injectable({
  providedIn: 'root'
})
export class EmailAdapter extends EmailRepository {
  private readonly emailConfig: EmailConfig = environment.emailService;

  constructor() {
    super();
    this.loadEmailJS();
  }

  private loadEmailJS(): void {
    if (typeof window !== 'undefined' && !window.emailjs) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
      script.onload = () => {
        window.emailjs?.init(this.emailConfig.publicKey);
      };
      document.head.appendChild(script);
    }
  }

  sendContactEmail(data: ContactFormData): Observable<boolean> {
    // En desarrollo, simulamos el envío exitoso
    if (!environment.production) {
      console.log('📧 Simulando envío de email de contacto:', data);
      return from(Promise.resolve(true));
    }

    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      phone: data.phone || 'No proporcionado',
      message: data.message,
      to_email: 'contacto@bloom-energia.com'
    };

    return from(
      window.emailjs?.send(
        this.emailConfig.serviceId,
        this.emailConfig.templateId,
        templateParams
      ) || Promise.reject('EmailJS no disponible')
    ).pipe(
      map(() => true),
      catchError(error => {
        console.error('Error sending contact email:', error);
        return throwError(() => new Error('Error al enviar el email de contacto'));
      })
    );
  }

  sendConfirmationEmail(email: string, name: string): Observable<boolean> {
    // En desarrollo, simulamos el envío exitoso
    if (!environment.production) {
      console.log('📧 Simulando envío de email de confirmación a:', email);
      return from(Promise.resolve(true));
    }

    const templateParams = {
      to_email: email,
      to_name: name,
      from_name: 'Bloom Team'
    };

    return from(
      window.emailjs?.send(
        this.emailConfig.serviceId,
        'confirmation_template', // Template ID para confirmación
        templateParams
      ) || Promise.reject('EmailJS no disponible')
    ).pipe(
      map(() => true),
      catchError(error => {
        console.error('Error sending confirmation email:', error);
        return throwError(() => new Error('Error al enviar el email de confirmación'));
      })
    );
  }
}