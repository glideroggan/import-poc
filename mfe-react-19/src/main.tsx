import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// For MFE, define a custom element
class MfeReact19 extends HTMLElement {
  connectedCallback() {
    // Create shadow root for encapsulation
    const shadow = this.attachShadow({ mode: 'open' });

    // Inject stylesheet into shadow root (computed relative to this module)
    try {
      const cssUrl = new URL('mfe-react-19.css', import.meta.url).href;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = cssUrl;
      shadow.appendChild(link);
    } catch (e) {
      // Fallback: do nothing if URL resolution fails
      console.warn('Could not inject CSS into shadow root', e);
    }

    // Mount React into an inner container inside the shadow root
    const mountPoint = document.createElement('div');
    shadow.appendChild(mountPoint);

    // Runtime-resilient mounting: try react-dom/client then react-dom and handle default exports
    (async function mount() {
      try {
        const client = await import('react-dom/client').catch(() => null);
        if (client && typeof (client as any).createRoot === 'function') {
          (client as any).createRoot(mountPoint).render(
            <React.StrictMode>
              <App />
            </React.StrictMode>
          );
          return;
        }

        const rd = await import('react-dom').catch(() => null);
        const renderer = rd && ((rd as any).render || (rd as any).default && (rd as any).default.render);
        if (typeof renderer === 'function') {
          renderer(
            <React.StrictMode>
              <App />
            </React.StrictMode>,
            mountPoint
          );
          return;
        }

        console.error('No compatible ReactDOM render method found at runtime', { client, rd });
      } catch (err) {
        console.error('Error mounting React MFE', err);
      }
    })();
  }
}

customElements.define('mfe-react-19', MfeReact19);

// Export for potential direct import
export { MfeReact19 }
