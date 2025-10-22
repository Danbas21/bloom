interface ApiConfig {
  baseUrl: string;
  endpoints: {
    validateCoupon: string;
    createPaymentIntent: string;
    getPaymentDetails: (code: string) => string;
    createSecondPaymentLink: string;
    register: string;
    login: string;
    googleLogin: string;
    profile: string;
    masterclassRegister: string; // ✅ NUEVO
  };
  stripe: {
    publishableKey: string;
  };
}

export const API_CONFIG: ApiConfig = {
  baseUrl: 'https://bloomlatina.com/api',
  endpoints: {
    validateCoupon: '/payments/validate-coupon',
    createPaymentIntent: '/payments/create-intent',
    getPaymentDetails: (code: string) => `/payments/${code}`,
    createSecondPaymentLink: '/payments/create-second-payment-link',
    register: '/users/register',
    login: '/users/login',
    googleLogin: '/users/google-login',
    profile: '/users/profile',
    masterclassRegister: '/masterclass/register.php', // ✅ Con .php
  },
  stripe: {
    publishableKey: 'pk_live_51SEMTU2WamPYwh8ftHdqT6qMq3cTiFdkgdsJOdQPcFi18pk7jb5nkB5niK1YixjOgUqLywMlGiNksMbSVVnfeSK800CS8LCffv'
  }
};