import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FirebaseConfig {
  readonly config = environment.firebase;
  
  readonly collections = {
    CONTACTS: 'contacts',
    TESTIMONIALS: 'testimonials',
    SETTINGS: 'settings'
  } as const;
}