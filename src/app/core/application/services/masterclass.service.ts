import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  MasterclassRegistration, 
  MasterclassRegistrationResponse 
} from '@features/masterclass/models/masterclass-registration.model';

@Injectable({
  providedIn: 'root'
})
export class MasterclassService {
  private http = inject(HttpClient);

  registerToMasterclass(data: MasterclassRegistration): Observable<MasterclassRegistrationResponse> {
    // ⚠️ URL hardcodeada para testing
    const url = 'https://bloomlatina.com/api/masterclass/register.php';
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    console.log('📤 Enviando a:', url);
    console.log('📦 Datos:', data);

    return this.http.post<MasterclassRegistrationResponse>(url, data, { headers });
  }
}