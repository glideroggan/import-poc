// Lightweight adapter to define a React-based custom element MFE
// Handles Shadow DOM, CSS injection, React 18/19 vs 17 fallback, and unmount on disconnect

export type DefineReactMfeOptions = {
  styles?: string | string[]; // CSS text to inject into shadowRoot
  shadowMode?: ShadowRootMode; // default 'open'
};

export function defineReactMfe(tag: string, render: (container: HTMLElement, shadowRoot: ShadowRoot) => { unmount?: () => void }, opts: DefineReactMfeOptions = {}) {
  if (customElements.get(tag)) return;
  class ReactMfeElement extends HTMLElement {
    #shadow!: ShadowRoot;
    #cleanup: (() => void) | null = null;
    connectedCallback() {
      this.#shadow = this.attachShadow({ mode: opts.shadowMode ?? 'open' });
      // inject styles
      const styles = Array.isArray(opts.styles) ? opts.styles : (opts.styles ? [opts.styles] : []);
      for (const css of styles) {
        const style = document.createElement('style');
        style.textContent = css;
        this.#shadow.appendChild(style);
      }
      const mount = document.createElement('div');
      this.#shadow.appendChild(mount);
      const res = render(mount, this.#shadow) || {};
      this.#cleanup = res.unmount || null;
    }
    disconnectedCallback() {
      try { this.#cleanup?.(); } catch {}
      this.#cleanup = null;
      // Shadow root is discarded when element removed; React roots should be unmounted by cleanup
    }
  }
  customElements.define(tag, ReactMfeElement);
}

// High-level helper MFEs can use with their own React/ReactDOM to minimize boilerplate.
// Keeps version isolation by using the MFE's passed-in runtime, not the host's.
export type HoistReactAppOptions = DefineReactMfeOptions & {
  // Optional URL(s) to CSS files to link into the shadowRoot
  cssUrls?: string | string[];
};

export function hoistReactApp(
  tag: string,
  deps: {
    React: any;
    App: any; // React component
    ReactDOM?: any; // react-dom (v17 compatible render/unmount)
    ReactDOMClient?: any; // react-dom/client (v18+ createRoot)
  },
  opts: HoistReactAppOptions = {}
) {
  const { React, App, ReactDOM, ReactDOMClient } = deps;
  defineReactMfe(
    tag,
    (container, shadowRoot) => {
      // Link external CSS files if provided
      const cssUrls = Array.isArray(opts.cssUrls) ? opts.cssUrls : (opts.cssUrls ? [opts.cssUrls] : []);
      for (const href of cssUrls) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        shadowRoot.appendChild(link);
      }

      const mountPoint = document.createElement('div');
      container.appendChild(mountPoint);

      let unmount: (() => void) | undefined;
      try {
        if (ReactDOMClient && typeof ReactDOMClient.createRoot === 'function') {
          const root = ReactDOMClient.createRoot(mountPoint);
          root.render(React.createElement(App));
          unmount = () => root.unmount();
        } else if (ReactDOM && (typeof ReactDOM.render === 'function' || (ReactDOM.default && typeof ReactDOM.default.render === 'function'))) {
          const renderer = (ReactDOM.render || (ReactDOM.default && ReactDOM.default.render));
          const unmountFn = (ReactDOM.unmountComponentAtNode || (ReactDOM.default && ReactDOM.default.unmountComponentAtNode));
          renderer(React.createElement(App), mountPoint);
          if (typeof unmountFn === 'function') unmount = () => unmountFn(mountPoint);
        } else {
          console.error('hoistReactApp: No compatible ReactDOM found. Provide ReactDOMClient (v18+) or ReactDOM (v17).');
        }
      } catch (e) {
        console.error('hoistReactApp: error during mount', e);
      }
      return { unmount };
    },
    { styles: opts.styles, shadowMode: opts.shadowMode }
  );
}
