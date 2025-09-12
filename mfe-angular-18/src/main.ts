import { createApplication } from '@angular/platform-browser';
import { EnvironmentInjector } from '@angular/core';
import { appConfig } from './app/app.config';
import { defineMfeAngular18 } from './mfe-element';

createApplication(appConfig)
  .then((appRef) => {
    const injector = appRef.injector as EnvironmentInjector;
    defineMfeAngular18(injector);
  })
  .catch((err) => console.error(err));
