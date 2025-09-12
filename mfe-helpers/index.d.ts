// Types-only shim: resolves 'mfe-helpers' module in MFEs

export type DefineReactMfeOptions = {
  styles?: string | string[];
  shadowMode?: ShadowRootMode;
};

export function hoistReactApp(
  tag: string,
  deps: { React: any; App: any; ReactDOM?: any; ReactDOMClient?: any },
  opts?: DefineReactMfeOptions & { cssUrls?: string | string[] }
): void;

export function openSharedModal(anchor: HTMLElement, opts: { title?: string; amount?: string; description?: string }): HTMLElement;

// Angular helper type (import via 'mfe-helpers' or dedicated subpath later)
export function hoistAngularApp(
  tag: string,
  deps: { createCustomElement: (component: any, options: { injector: any }) => any; injector: any; component: any }
): void;
