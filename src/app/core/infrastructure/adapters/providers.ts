import { Provider } from '@angular/core';
import { ContactRepository, EmailRepository } from '@core/domain';
import {  EmailAdapter } from './index';

export const infrastructureProviders: Provider[] = [

  {
    provide: EmailRepository,
    useClass: EmailAdapter
  }
];
