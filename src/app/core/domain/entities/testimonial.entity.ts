export interface TestimonialEntity {
  readonly id: string;
  readonly name: string;
  readonly message: string;
  readonly rating?: number;
  readonly photo?: string;
  readonly isVisible: boolean;
  readonly order: number;
  readonly createdAt: Date;
}