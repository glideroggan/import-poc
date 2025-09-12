// Widget Wrapper Web Component
// This component loads and wraps MFEs based on a manifest

export interface Manifest {
  entry: string;
  element: string;
  version: string;
}

export class WidgetWrapper extends HTMLElement {
  private manifestUrl: string = '';
  private mfeElement: HTMLElement | null = null;
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['manifest-url'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (name === 'manifest-url' && newValue !== oldValue) {
      this.manifestUrl = newValue;
      this.loadMFE();
    }
  }

  private async loadMFE() {
    if (!this.manifestUrl) return;

    try {
      const response = await fetch(this.manifestUrl);
      const manifest: Manifest = await response.json();

      // First try host-driven bootstrap via dynamic import and adapters
      let definedByHost = false;
      try {
        const mod: any = await import(/* webpackIgnore: true */ manifest.entry);
        // Pattern A: module exposes a register function that receives adapters
        if (mod && typeof mod.registerMfe === 'function') {
          const { defineReactMfe } = await import('./adapters-react.js');
          const { defineAngularMfe } = await import('./adapters-angular.js');
          await mod.registerMfe({ defineReactMfe, defineAngularMfe });
          definedByHost = true;
        } else if (mod && mod.default && typeof mod.default === 'object') {
          // Pattern B: descriptor object { framework, tag?, createRender?, styles? }
          const desc = mod.default as any;
          if (desc.framework === 'react' && typeof desc.createRender === 'function') {
            const { defineReactMfe } = await import('./adapters-react.js');
            const tag = desc.tag || manifest.element;
            defineReactMfe(tag, desc.createRender(), { styles: desc.styles });
            definedByHost = true;
          } else if (desc.framework === 'angular' && typeof desc.defineWith === 'function') {
            // Optional: allow an Angular descriptor to define itself via provided injector
            const { defineAngularMfe } = await import('./adapters-angular.js');
            // desc.defineWith should internally call defineAngularMfe with the proper injector/component
            await desc.defineWith({ defineAngularMfe });
            definedByHost = true;
          }
        }
      } catch (e) {
        // Dynamic import may fail due to CORS or module shape; fall back to legacy script approach
        console.warn('Dynamic import failed or incompatible MFE descriptor, falling back to script load for', manifest.element, e);
      }

      if (!definedByHost) {
        // Legacy: load by adding a <script type="module"> tag which is expected to self-define the custom element
        await this.loadScript(manifest.entry);
      }

      // Create and append the MFE element to shadow DOM
      this.mfeElement = document.createElement(manifest.element);
      this.shadow.appendChild(this.mfeElement);

      console.log(`Loaded MFE ${manifest.element} version ${manifest.version}`);
    } catch (error) {
      console.error('Failed to load MFE:', error);
      this.shadow.innerHTML = '<p>Error loading MFE</p>';
    }
  }

  private loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.type = 'module';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script ${src}`));
      // Append script as child of the wrapper
      this.appendChild(script);
    });
  }

  connectedCallback() {
    if (!this.manifestUrl) {
      this.shadow.innerHTML = '<p>No manifest URL provided</p>';
    }
  }

  disconnectedCallback() {
    // Cleanup is automatic: shadow DOM and child scripts are removed with the element
  }
}

customElements.define('widget-wrapper', WidgetWrapper);
