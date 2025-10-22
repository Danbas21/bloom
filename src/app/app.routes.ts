import { Routes } from '@angular/router';
import { authGuard } from '@shared/guards/auth.guard';


export const routes: Routes = [
  // Landing
  {
    path: '',
    loadComponent: () => 
      import('./features/landing/pages/landing-page/landing-page').then(m => m.LandingPage),
    title: 'Bloom - Transformación Femenina'
  },

  // About
  {
    path: 'about',
    loadComponent: () => 
      import('./features/about/pages/about-page/about-page').then(m => m.AboutPage),
    title: 'Sobre Caredy - Bloom'
  },

  // Bloom Info
  {
    path: 'bloom-info',
    loadComponent: () => 
      import('./features/bloom-info/pages/bloom-info-page/bloom-info-page').then(m => m.BloomInfoPage),
    title: 'Qué es Bloom'
  },
  {
    path: 'terminos-y-condiciones',
    loadComponent: () => 
      import('./features/legal/pages/terms-page/terms-page/terms-page').then(m => m.TermsPage),
    title: 'Términos y Condiciones - Bloom'
  },
  {
    path: 'aviso-de-privacidad',
    loadComponent: () => 
    import('./features/legal/pages/privacy-page/privacy-page/privacy-page').then(m => m.PrivacyPage),
    title: 'Aviso de Privacidad - Bloom'
  },
  

  // Contact
  {
    path: 'contact',
    loadComponent: () => 
      import('./features/contact/pages/contact-page/contact-page').then(m => m.ContactPage),
    title: 'Contacto - Bloom'
  },

  // Checkout - NUEVO
  {
    path: 'checkout',
    loadComponent: () => 
      import('./features/checkout/pages/checkout-page/checkout-page').then(m => m.CheckoutPage),
    title: 'Checkout - Bloom'
  },

  // Payment Success - NUEVO
  {
    path: 'payment-success',
    loadComponent: () => 
      import('./features/payment-success/pages/success-page/success-page').then(m => m.SuccessPage),
    title: 'Pago Exitoso - Bloom'
  },

  // Login - NUEVO
  {
    path: 'login',
    loadComponent: () => 
      import('./features/user-area/pages/login-page/login-page').then(m => m.LoginPage),
    title: 'Iniciar Sesión - Bloom'
  },

  // User Area - NUEVO (protegido)
  {
    path: 'user/dashboard',
    loadComponent: () => 
      import('./features/user-area/pages/dashboard-page/dashboard-page').then(m => m.DashboardPage),
    canActivate: [authGuard],
    title: 'Mi Cuenta - Bloom'
  },
{
   path: 'masterclass',
    loadComponent: () => import('./features/masterclass/pages/masterclass-page/masterclass-page').then(m => m.MasterclassPageComponent)
  },

  // 404
  {
    path: '**',
    redirectTo: ''
  }, 

  
];