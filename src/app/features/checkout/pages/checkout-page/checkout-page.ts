import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService, StripeService } from '@core/application';
import { ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonComponent],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css'
})



export class CheckoutPage implements OnInit, OnDestroy {
  checkoutForm: FormGroup;
  
  // Signals
  readonly paymentType = signal<'full' | 'partial'>('full');
  // readonly couponCode = signal<string>('');
  readonly couponApplied = signal<boolean>(false);
  readonly couponError = signal<string | null>(null);
  readonly isValidatingCoupon = signal<boolean>(false);
  
  readonly baseAmount = signal<number>(4800);
  readonly discount = signal<number>(0);
  readonly discountAmount = computed(() => 
    (this.baseAmount() * this.discount()) / 100
  );
  readonly finalAmount = computed(() => 
    this.baseAmount() - this.discountAmount()
  );
  readonly minAmount = computed(() => 
    this.finalAmount() * 0.5
  );
  readonly pendingAmount = computed(() => 
    this.finalAmount() - this.minAmount()
  );

  couponCode = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    public paymentService: PaymentService,
    public stripeService: StripeService
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      age: [''],
      referralSource: [''],
      acceptTerms: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    // Esperar a que Stripe se cargue
    const checkStripe = setInterval(() => {
      if (this.stripeService.isStripeLoaded()) {
        this.stripeService.createCardElement('card-element');
        clearInterval(checkStripe);
      }
    }, 100);
  }

  ngOnDestroy(): void {
    this.stripeService.destroyCardElement();
  }

  /**
   * Validar cupón
   */
  validateCoupon(): void {
    const code = this.couponCode.trim().toUpperCase();
    
    if (!code) {
      this.couponError.set('Ingresa un código de cupón');
      return;
    }

    this.isValidatingCoupon.set(true);
    this.couponError.set(null);

    this.paymentService.validateCoupon(code).subscribe({
      next: (response) => {
        this.isValidatingCoupon.set(false);
        
        if (response.success && response.coupon) {
          this.couponApplied.set(true);
          this.discount.set(response.coupon.discount_percent);
          this.couponError.set(null);
        } else {
          this.couponError.set(response.message || 'Cupón inválido');
          this.couponApplied.set(false);
        }
      },
      error: () => {
        this.isValidatingCoupon.set(false);
        this.couponError.set('Error al validar cupón');
        this.couponApplied.set(false);
      }
    });
  }

  /**
   * Remover cupón
   */
  removeCoupon(): void {
    this.couponCode = '';
    this.couponApplied.set(false);
    this.discount.set(0);
    this.couponError.set(null);
  }

  /**
   * Cambiar tipo de pago
   */
  setPaymentType(type: 'full' | 'partial'): void {
    this.paymentType.set(type);
  }

  /**
   * Verificar si un campo es inválido
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.checkoutForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Procesar pago
   */
  async handleSubmit(): Promise<void> {
    if (!this.checkoutForm.valid) {
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.paymentService.isProcessing.set(true);

    try {
      const formValue = this.checkoutForm.value;
      
      // Calcular monto a pagar
      const amountToPay = this.paymentType() === 'full' 
        ? this.finalAmount() 
        : this.minAmount();

      // Crear Payment Intent
      const paymentData = {
        email: formValue.email,
        full_name: formValue.fullName,
        phone: formValue.phone,
        age: formValue.age || undefined,
        referral_source: formValue.referralSource || undefined,
        amount: amountToPay,
        payment_type: this.paymentType(),
        ...(this.couponApplied() && {
          coupon_code: this.couponCode.toUpperCase(),
          discount_percent: this.discount(),
          discount_amount: this.discountAmount(),
          final_amount: this.finalAmount()
        })
      };

      const intentResponse = await this.paymentService
        .createPaymentIntent(paymentData)
        .toPromise();

      if (!intentResponse?.success) {
        throw new Error('Error al crear intención de pago');
      }

      // Confirmar pago con Stripe
      const billingDetails = {
        name: formValue.fullName,
        email: formValue.email,
        phone: formValue.phone
      };

      const paymentIntent = await this.stripeService.confirmPayment(
        intentResponse.client_secret,
        billingDetails
      );

      // Redirigir a página de éxito
      this.router.navigate(['/payment-success'], {
        queryParams: {
          code: intentResponse.confirmation_code,
          amount: amountToPay,
          type: this.paymentType()
        }
      });

    } catch (error: any) {
      console.error('Error en el pago:', error);
      alert(error.message || 'Error al procesar el pago. Intenta nuevamente.');
    } finally {
      this.paymentService.resetProcessing();
    }
  }
}