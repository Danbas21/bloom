// ===== src/app/core/domain/entities/contact.entity.ts =====
export interface ContactEntity {
  readonly id?: string;
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly message: string;
  readonly createdAt?: Date;
  readonly status?: ContactStatus;
}

export enum ContactStatus {
  PENDING = 'pending',
  PROCESSED = 'processed',
  REPLIED = 'replied'
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
