import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_CONFIG } from '@core/infrastructure/config/api.config';
import { UserEntity, AuthResponse } from '@core/domain/entities/user.entity';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'bloom_auth_token';
  
  // Signals
  readonly currentUser = signal<UserEntity | null>(null);
  readonly isAuthenticated = signal<boolean>(false);
  readonly isLoading = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.checkAuth();
  }

  /**
   * Registro de usuario
   */
  register(email: string, password: string, fullName: string, phone: string): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.register}`,
      { email, password, full_name: fullName, phone }
    ).pipe(
      tap(response => {
        this.isLoading.set(false);
        if (response.success && response.token) {
          this.setAuth(response.token, response.user!);
        }
      })
    );
  }

  /**
   * Login tradicional
   */
  login(email: string, password: string): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.login}`,
      { email, password }
    ).pipe(
      tap(response => {
        this.isLoading.set(false);
        if (response.success && response.token) {
          this.setAuth(response.token, response.user!);
        }
      })
    );
  }

  /**
   * Login con Google
   */
  googleLogin(googleId: string, email: string, fullName: string): Observable<AuthResponse> {
    this.isLoading.set(true);
    
    return this.http.post<AuthResponse>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.googleLogin}`,
      { google_id: googleId, email, full_name: fullName }
    ).pipe(
      tap(response => {
        this.isLoading.set(false);
        if (response.success && response.token) {
          this.setAuth(response.token, response.user!);
        }
      })
    );
  }

  /**
   * Obtener perfil
   */
  getProfile(): Observable<any> {
    return this.http.get(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.profile}`,
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap((response: any) => {
        if (response.success && response.user) {
          this.currentUser.set(response.user);
        }
      })
    );
  }

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/']);
  }

  /**
   * Guardar autenticación
   */
  private setAuth(token: string, user: UserEntity): void {
    localStorage.setItem(this.storageKey, token);
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  /**
   * Verificar autenticación
   */
  private checkAuth(): void {
    const token = this.getToken();
    if (token) {
      this.isAuthenticated.set(true);
      this.getProfile().subscribe();
    }
  }

  /**
   * Obtener token
   */
  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  /**
   * Headers con autenticación
   */
  private getAuthHeaders(): { [key: string]: string } {
    const token = this.getToken();
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }
}