import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, catchError, of } from 'rxjs';
import { ContactRepository, EmailRepository } from '../repositories';
import { ContactFormData, ContactEntity } from '../entities';

@Injectable({
  providedIn: 'root'
})
export class SendContactUseCase {
  private readonly contactRepository = inject(ContactRepository);
  private readonly emailRepository = inject(EmailRepository);

  execute(contactData: ContactFormData): Observable<{ success: boolean; contact?: ContactEntity; error?: string }> {
    return forkJoin({
      contact: this.contactRepository.submitContact(contactData),
      emailSent: this.emailRepository.sendContactEmail(contactData),
      confirmationSent: this.emailRepository.sendConfirmationEmail(contactData.email, contactData.name)
    }).pipe(
      map(({ contact, emailSent, confirmationSent }) => ({
        success: true,
        contact
      })),
      catchError(error => {
        console.error('Error in SendContactUseCase:', error);
        return of({
          success: false,
          error: 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.'
        });
      })
    );
  }
}