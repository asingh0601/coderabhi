import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideTesserang } from 'tesserang';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideTesserang({ brand: '#2563eb', mode: 'dark' })],
};
