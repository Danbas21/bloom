export interface UserEntity {
  id: number;
  email: string;
  full_name: string;
  phone: string;
  age?: number;
  referral_source?: string;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  user?: UserEntity;
  token?: string;
  message?: string;
}