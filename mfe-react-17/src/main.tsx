import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'

class MfeReact17 extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });

    try {
      const cssUrl = new URL('mfe-react-17.css', import.meta.url).href;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = cssUrl;
      shadow.appendChild(link);
    } catch (e) {
      console.warn('Could not inject CSS into shadow root', e);
    }

    const mountPoint = document.createElement('div');
    shadow.appendChild(mountPoint);

    // Runtime-resilient mounting: try react-dom/client then react-dom and handle default exports
    (async function mount() {
      try {
        // Try the modern client API
        const client = await import('react-dom/client').catch(() => null);
        if (client && typeof (client as any).createRoot === 'function') {
          (client as any).createRoot(mountPoint).render(React.createElement(App, null));
          return;
        }

        // Fallback to react-dom render
        const rd = await import('react-dom').catch(() => null);
        const renderer = rd && ((rd as any).render || (rd as any).default && (rd as any).default.render);
        if (typeof renderer === 'function') {
          renderer(React.createElement(App, null), mountPoint);
          return;
        }

        console.error('No compatible ReactDOM render method found at runtime', { client, rd });
      } catch (err) {
        console.error('Error mounting React MFE', err);
      }
    })();
  }
}

customElements.define('mfe-react-17', MfeReact17);

export { MfeReact17 }
