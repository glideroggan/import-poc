// Angular hoisting helper without importing Angular packages here.
// The MFE must pass its own createCustomElement (from @angular/elements),
// EnvironmentInjector, and Component type. This keeps versions isolated and avoids
// bare imports in the shared bundle.

export function hoistAngularApp(
  tag: string,
  deps: {
    createCustomElement: (component: any, options: { injector: any }) => any;
    injector: any;
    component: any;
  }
) {
  if (customElements.get(tag)) return;
  const el = deps.createCustomElement(deps.component, { injector: deps.injector });
  customElements.define(tag, el);
}
