/**
 * Configuration globale de l'application Angular.
 * Enregistre les providers nécessaires au démarrage :
 *   - provideBrowserGlobalErrorListeners : capture les erreurs globales du navigateur
 *   - provideRouter(routes, withComponentInputBinding()) : active le routing et permet d'injecter les paramètres de route directement via input()
 *   - provideHttpClient(withFetch)       : active le client HTTP en mode Fetch API (moderne)
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch())
  ]
};
