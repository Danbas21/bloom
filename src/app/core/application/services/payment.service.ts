import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '@core/infrastructure/config/api.config';
import {
  CreatePaymentDTO,
  PaymentEntity,
  PaymentIntentResponse
} from '@core/domain/entities/payment.entity';
import { ValidateCouponResponse } from '@core/domain/entities/coupon.entity';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  // Signals
  readonly isProcessing = signal<boolean>(false);
  readonly currentPayment = signal<PaymentEntity | null>(null);
  readonly appliedCoupon = signal<ValidateCouponResponse | null>(null);

  constructor(private http: HttpClient) {}

  /**
   * Validar cupón
   */
  validateCoupon(code: string): Observable<ValidateCouponResponse> {
    return this.http.post<ValidateCouponResponse>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.validateCoupon}`,
      { code }
    );
  }

  /**
   * Crear Payment Intent
   */
  createPaymentIntent(data: CreatePaymentDTO): Observable<PaymentIntentResponse> {
    this.isProcessing.set(true);
    
    return this.http.post<PaymentIntentResponse>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.createPaymentIntent}`,
      data
    );
  }

  /**
   * Obtener detalles de pago
   */
  getPaymentDetails(confirmationCode: string): Observable<any> {
    return this.http.get(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.getPaymentDetails(confirmationCode)}`
    );
  }

  /**
   * Crear link de segundo pago
   */
  createSecondPaymentLink(paymentId: number): Observable<any> {
    return this.http.post(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.createSecondPaymentLink}`,
      { payment_id: paymentId }
    );
  }

  /**
   * Calcular montos
   */
  calculateAmounts(baseAmount: number = 4800, discountPercent: number = 0) {
    const discountAmount = (baseAmount * discountPercent) / 100;
    const finalAmount = baseAmount - discountAmount;
    const minPayment = finalAmount * 0.5; // 50% mínimo

    return {
      baseAmount,
      discountAmount,
      finalAmount,
      minPayment,
      discountPercent
    };
  }

  /**
   * Reset processing state
   */
  resetProcessing(): void {
    this.isProcessing.set(false);
  }
}