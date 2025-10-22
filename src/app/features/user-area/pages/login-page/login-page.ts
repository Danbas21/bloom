import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@core/application';
import { ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ButtonComponent],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
  loginForm: FormGroup;
  registerForm: FormGroup;

  readonly activeTab = signal<'login' | 'register'>('login');
  readonly loginError = signal<string | null>(null);
  readonly registerError = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private router: Router,
    public authService: AuthService
  ) {
    // Login form
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Register form
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  /**
   * Login
   */
  handleLogin(): void {
    if (!this.loginForm.valid) {
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loginError.set(null);
    const { email, password } = this.loginForm.value;

    this.authService.login(email, password).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/user/dashboard']);
        } else {
          this.loginError.set(response.message || 'Error al iniciar sesión');
        }
      },
      error: (error) => {
        this.loginError.set('Credenciales inválidas. Verifica tus datos.');
      }
    });
  }

  /**
   * Register
   */
  handleRegister(): void {
    if (!this.registerForm.valid) {
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.registerError.set(null);
    const { fullName, email, phone, password } = this.registerForm.value;

    this.authService.register(email, password, fullName, phone).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/user/dashboard']);
        } else {
          this.registerError.set(response.message || 'Error al crear cuenta');
        }
      },
      error: (error) => {
        this.registerError.set('Error al crear cuenta. El email puede estar en uso.');
      }
    });
  }

  /**
   * Google Login
   */
  handleGoogleLogin(): void {
    // TODO: Implementar Google OAuth
    // Por ahora mostrar mensaje
    alert('Google OAuth se implementará en la siguiente fase. Por ahora usa email/contraseña.');
  }

  isLoginFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isRegisterFieldInvalid(field: string): boolean {
    const control = this.registerForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}