export interface CouponEntity {
  id: number;
  code: string;
  discount_percent: number;
  valid_days: number;
  max_uses: number | null;
  current_uses: number;
  is_active: boolean;
  created_at: string;
  expires_at: string;
}

export interface ValidateCouponResponse {
  success: boolean;
  coupon?: CouponEntity;
  discount_amount?: number;
  final_amount?: number;
  message?: string;
}