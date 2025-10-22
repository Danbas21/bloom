import { Observable } from 'rxjs';
import { ContactEntity, ContactFormData } from '../entities';

export abstract class ContactRepository {
  abstract submitContact(contactData: ContactFormData): Observable<ContactEntity>;
  abstract getContacts(): Observable<ContactEntity[]>;
  abstract getContactById(id: string): Observable<ContactEntity | null>;
  abstract updateContactStatus(id: string, status: string): Observable<boolean>;
}