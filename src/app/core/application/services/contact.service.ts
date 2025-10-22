import { Injectable, signal } from '@angular/core';
import { Observable, of, tap, delay } from 'rxjs';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  // Angular 20: Signals for reactive state management
  private readonly isLoadingSignal = signal(false);
  private readonly lastSubmissionSignal = signal<Date | null>(null);
  
  readonly isLoading = this.isLoadingSignal.asReadonly();
  readonly lastSubmission = this.lastSubmissionSignal.asReadonly();

  submitContact(contactData: ContactFormData): Observable<{ success: boolean; error?: string }> {
    this.isLoadingSignal.set(true);
    
    // Simular envío y redirigir a WhatsApp
    return of({ success: true }).pipe(
      delay(1000), // Simular tiempo de envío
      tap(() => {
        // Crear mensaje para WhatsApp
        const message = `Hola! Me llamo ${contactData.name}

📧 Email: ${contactData.email}
📱 Teléfono: ${contactData.phone || 'No proporcionado'}

💬 Mensaje: ${contactData.message}

¡Quiero saber más sobre Bloom!`;

        const whatsappUrl = `https://wa.me/525512345678?text=${encodeURIComponent(message)}`;
        
        // Abrir WhatsApp en nueva pestaña
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 500);
        
        this.lastSubmissionSignal.set(new Date());
        this.isLoadingSignal.set(false);
      })
    );
  }

  canSubmit(): boolean {
    const lastSubmission = this.lastSubmissionSignal();
    if (!lastSubmission) return true;
    
    // Permitir nueva submisión después de 2 minutos
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    return lastSubmission < twoMinutesAgo;
  }
}