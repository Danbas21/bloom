import { Injectable, signal } from '@angular/core';
import { API_CONFIG } from '@core/infrastructure/config/api.config';

// Declarar Stripe globalmente (se carga desde CDN)
declare var Stripe: any;

@Injectable({
  providedIn: 'root'
})
export class StripeService {
  private stripe: any;
  private elements: any;
  private cardElement: any;

  readonly isStripeLoaded = signal<boolean>(false);
  readonly cardError = signal<string | null>(null);

  constructor() {
    this.loadStripe();
  }

  /**
   * Cargar Stripe.js desde CDN
   */
  private loadStripe(): void {
    if (typeof Stripe !== 'undefined') {
      this.initializeStripe();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/';
    script.onload = () => {
      this.initializeStripe();
    };
    document.head.appendChild(script);
  }

  /**
   * Inicializar Stripe
   */
  private initializeStripe(): void {
    this.stripe = Stripe(API_CONFIG.stripe.publishableKey);
    this.isStripeLoaded.set(true);
  }

  /**
   * Crear elementos de tarjeta
   */
  createCardElement(elementId: string): void {
    if (!this.stripe) {
      console.error('Stripe no está cargado');
      return;
    }

    this.elements = this.stripe.elements();
    
    this.cardElement = this.elements.create('card', {
      style: {
        base: {
          fontSize: '16px',
          color: '#ffffff',
          fontFamily: '"Poppins", sans-serif',
          '::placeholder': {
            color: '#aab7c4',
          },
          iconColor: '#2ef8a0',
        },
        invalid: {
          color: '#ff0534',
          iconColor: '#ff0534',
        },
      },
      hidePostalCode: true,
    });

    this.cardElement.mount(`#${elementId}`);

    // Escuchar cambios en la tarjeta
    this.cardElement.on('change', (event: any) => {
      if (event.error) {
        this.cardError.set(event.error.message);
      } else {
        this.cardError.set(null);
      }
    });
  }

  /**
   * Confirmar pago
   */
  async confirmPayment(clientSecret: string, billingDetails: any): Promise<any> {
    if (!this.stripe || !this.cardElement) {
      throw new Error('Stripe no está inicializado');
    }

    const { error, paymentIntent } = await this.stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: this.cardElement,
          billing_details: billingDetails,
        },
      }
    );

    if (error) {
      throw error;
    }

    return paymentIntent;
  }

  /**
   * Destruir elementos
   */
  destroyCardElement(): void {
    if (this.cardElement) {
      this.cardElement.destroy();
      this.cardElement = null;
    }
  }
}