declare module 'mfe-helpers/angular' {
  export function hoistAngularApp(
    tag: string,
    deps: { createCustomElement: (component: any, options: { injector: any }) => any; injector: any; component: any }
  ): void;
}

declare module 'mfe-helpers/modal' {
  export function openSharedModal(anchor: HTMLElement, opts: { title?: string; amount?: string; description?: string }): HTMLElement;
}
