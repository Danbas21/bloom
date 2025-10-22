import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MasterclassService } from '@core/application/services/masterclass.service';

@Component({
  selector: 'app-masterclass-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './masterclass-page.html',
  styleUrl: './masterclass-page.css'
})


export class MasterclassPageComponent {
  private fb = inject(FormBuilder);
  private masterclassService = inject(MasterclassService);
  private router = inject(Router);

  // Signals para estado reactivo
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  // Reactive Form
  registrationForm: FormGroup;

  constructor() {
    this.registrationForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.minLength(10)]],
      age: ['', [Validators.required, Validators.min(15), Validators.max(100)]],
      cityCountry: ['', [Validators.required, Validators.minLength(3)]],
      howFound: ['', Validators.required]
    });
  }

  onSubmit(): void {
    // Limpiar mensajes previos
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    const formData = this.registrationForm.value;

    this.masterclassService.registerToMasterclass(formData).subscribe({
      next: (response) => {
        this.isLoading.set(false);
        if (response.success) {
          this.successMessage.set(response.message);
          this.registrationForm.reset();
          
          // Opcional: redirigir después de 5 segundos
          // setTimeout(() => {
          //   this.router.navigate(['/']);
          // }, 5000);
        } else {
          this.errorMessage.set(response.message);
        }
      },
      error: (error) => {
        this.isLoading.set(false);
        console.error('Error al registrar:', error);
        
        if (error.error && error.error.message) {
          this.errorMessage.set(error.error.message);
        } else {
          this.errorMessage.set('Hubo un error al procesar tu registro. Por favor intenta nuevamente.');
        }
      }
    });
  }
}