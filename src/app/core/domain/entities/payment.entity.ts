export interface PaymentEntity {
  id: number;
  userId: number;
  stripePaymentIntentId: string;
  stripeCustomerId: string;
  amountTotal: number;
  amountPaid: number;
  amountPending: number;
  discountCoupon: string | null;
  discountPercent: number;
  discountAmount: number;
  paymentStatus: 'pending' | 'partial' | 'completed' | 'refunded';
  paymentMethod: string;
  installments: number;
  secondPaymentLink: string | null;
  confirmationCode: string;
  notes: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface CreatePaymentDTO {
  email: string;
  full_name: string;
  phone: string;
  age?: number;
  referral_source?: string;
  amount: number;
  payment_type: 'full' | 'partial';
  coupon_code?: string;
  discount_percent?: number;
  discount_amount?: number;
  final_amount?: number;
}

export interface PaymentIntentResponse {
  success: boolean;
  client_secret: string;
  payment_id: number;
  confirmation_code: string;
  publishable_key: string;
}