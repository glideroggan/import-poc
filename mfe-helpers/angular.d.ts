export function hoistAngularApp(
  tag: string,
  deps: { createCustomElement: (component: any, options: { injector: any }) => any; injector: any; component: any }
): void;
