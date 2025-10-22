import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService, PaymentService } from '@core/application';
import { ButtonComponent } from '@shared/components';
import { PaymentEntity } from '@core/domain/entities/payment.entity';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css'
})


export class DashboardPage implements OnInit {
  readonly payments = signal<PaymentEntity[]>([]);
  readonly isLoadingPayments = signal<boolean>(true);

  readonly userName = computed(() => 
    this.authService.currentUser()?.full_name || 'Usuario'
  );

  readonly totalPaid = computed(() => 
    this.payments().reduce((sum, p) => sum + p.amountPaid, 0)
  );

  readonly totalPending = computed(() => 
    this.payments().reduce((sum, p) => sum + p.amountPending, 0)
  );

  readonly daysUntilWorkshop = computed(() => {
    const workshopDate = new Date('2025-10-18');
    const today = new Date();
    const diffTime = workshopDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} días` : 'Hoy';
  });

  constructor(
    public authService: AuthService,
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  private loadPayments(): void {
    this.authService.getProfile().subscribe({
      next: (response) => {
        if (response.success && response.payments) {
          this.payments.set(response.payments);
        }
        this.isLoadingPayments.set(false);
      },
      error: (error) => {
        console.error('Error al cargar pagos:', error);
        this.isLoadingPayments.set(false);
      }
    });
  }

  handleLogout(): void {
    if (confirm('¿Estás segura de que quieres cerrar sesión?')) {
      this.authService.logout();
    }
  }

  handlePayRemaining(payment: PaymentEntity): void {
    // Crear link de segundo pago
    this.paymentService.createSecondPaymentLink(payment.id).subscribe({
      next: (response) => {
        if (response.success && response.payment_link) {
          // Redirigir al checkout con el saldo pendiente
          this.router.navigate(['/checkout'], {
            queryParams: {
              payment_id: payment.id,
              amount: payment.amountPending,
              type: 'second_payment'
            }
          });
        }
      },
      error: (error) => {
        console.error('Error al crear link de pago:', error);
        alert('Error al procesar. Intenta nuevamente.');
      }
    });
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'completed': 'Completado',
      'partial': 'Pago Parcial',
      'pending': 'Pendiente',
      'refunded': 'Reembolsado'
    };
    return labels[status] || status;
  }
}