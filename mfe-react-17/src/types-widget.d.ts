declare module 'widget-wrapper' {
  export function openSharedModal(anchor: HTMLElement, opts: { title: string; amount?: string; description?: string }): void;
  export const SharedModal: any;
  export function hoistReactApp(
    tag: string,
    deps: { React: any; App: any; ReactDOM?: any; ReactDOMClient?: any },
    opts?: { styles?: string | string[]; shadowMode?: ShadowRootMode; cssUrls?: string | string[] }
  ): void;
}

// typings for 'mfe-helpers' are provided by the workspace package 'mfe-helpers'
