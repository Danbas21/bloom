import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaymentService } from '@core/application';
import { ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-success-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent],
  templateUrl: './success-page.ts.html',
  styleUrl: './success-page.ts.css'
})
export class SuccessPage implements OnInit {
  readonly confirmationCode = signal<string>('');
  readonly amountPaid = signal<number>(0);
  readonly paymentType = signal<'full' | 'partial'>('full');
  readonly paymentDetails = signal<any>(null);

  constructor(
    private route: ActivatedRoute,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.confirmationCode.set(params['code'] || '');
      this.amountPaid.set(parseFloat(params['amount']) || 0);
      this.paymentType.set(params['type'] || 'full');

      if (this.confirmationCode()) {
        this.loadPaymentDetails();
      }
    });
  }

  private loadPaymentDetails(): void {
    this.paymentService.getPaymentDetails(this.confirmationCode()).subscribe({
      next: (response) => {
        if (response.success && response.payment) {
          this.paymentDetails.set(response.payment);
        }
      },
      error: (error) => {
        console.error('Error al cargar detalles del pago:', error);
      }
    });
  }
}