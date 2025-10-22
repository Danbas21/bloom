export interface MasterclassRegistration {
  fullName: string;
  email: string;
  phone: string;
  age: number;
  cityCountry: string;
  howFound: string;
}

export interface MasterclassRegistrationResponse {
  success: boolean;
  message: string;
  registrationId?: number;
}