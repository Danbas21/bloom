import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions, withInMemoryScrolling } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';


import { routes } from './app.routes';

export function shouldLoadHeroVideo(): boolean {
  const connection = (navigator as any)?.connection;
  const saveData = connection?.saveData;
  const slowConnection = connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g';
  
  // No cargar video si está activado el ahorro de datos o conexión lenta
  return !saveData && !slowConnection;
}

export const appConfig: ApplicationConfig = {
  providers: [
    // Angular 20: Zoneless change detection (estable)
    provideZoneChangeDetection({ 
      eventCoalescing: true,
      runCoalescing: true // Nueva optimización Angular 20
    }),
    
    // Client hydration para mejor SSR
    provideClientHydration(),
    
    // Router optimizado
    provideRouter(
      routes,
      withViewTransitions(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      })
    ),
    
    // Animations async (nueva API Angular 20)
    provideAnimationsAsync(),
    
    // HTTP Client con fetch
    provideHttpClient(withFetch())
  ]
};