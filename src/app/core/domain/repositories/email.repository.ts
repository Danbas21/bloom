import { Observable } from 'rxjs';
import { ContactFormData } from '../entities';

export interface EmailConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export abstract class EmailRepository {
  abstract sendContactEmail(data: ContactFormData): Observable<boolean>;
  abstract sendConfirmationEmail(email: string, name: string): Observable<boolean>;
}
