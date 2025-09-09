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

      // Load the MFE script
      await this.loadScript(manifest.entry);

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
