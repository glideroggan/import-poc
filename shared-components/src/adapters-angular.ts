import { createCustomElement } from '@angular/elements';
import type { EnvironmentInjector, Type } from '@angular/core';

// Define an Angular Element custom element with Shadow DOM encapsulation.
export function defineAngularMfe<T>(tag: string, injector: EnvironmentInjector, component: Type<T>) {
  if (customElements.get(tag)) return;
  const el = createCustomElement(component as any, { injector });
  customElements.define(tag, el);
}
