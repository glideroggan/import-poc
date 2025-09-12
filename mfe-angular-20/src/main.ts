import { createApplication } from '@angular/platform-browser';
import { EnvironmentInjector } from '@angular/core';
import { appConfig } from './app/app.config';
import { defineMfeAngular20 } from './mfe-element';

createApplication(appConfig)
  .then((appRef) => {
    const injector = appRef.injector as EnvironmentInjector;
    defineMfeAngular20(injector);
  })
  .catch((err) => console.error(err));
