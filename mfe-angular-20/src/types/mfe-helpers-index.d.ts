declare module 'mfe-helpers' {
  export function hoistAngularApp(
    tag: string,
    deps: { createCustomElement: (component: any, options: { injector: any }) => any; injector: any; component: any }
  ): void;
  export function openSharedModal(anchor: HTMLElement, opts: { title?: string; amount?: string; description?: string }): HTMLElement;
}
