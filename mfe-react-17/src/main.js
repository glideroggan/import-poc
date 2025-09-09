import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
class MfeReact17 extends HTMLElement {
    connectedCallback() {
        const shadow = this.attachShadow({ mode: 'open' });
        try {
            const cssUrl = new URL('mfe-react-17.css', import.meta.url).href;
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = cssUrl;
            shadow.appendChild(link);
        }
        catch (e) {
            console.warn('Could not inject CSS into shadow root', e);
        }
        const mountPoint = document.createElement('div');
        shadow.appendChild(mountPoint);
        // Support both React 17 (ReactDOM.render) and newer React (createRoot)
        try {
            // @ts-ignore
            if (ReactDOM && typeof ReactDOM.createRoot === 'function') {
                // @ts-ignore
                ReactDOM.createRoot(mountPoint).render(React.createElement(App, null));
            }
            else if (ReactDOM && typeof ReactDOM.render === 'function') {
                // @ts-ignore
                ReactDOM.render(React.createElement(App, null), mountPoint);
            }
            else {
                console.error('No compatible ReactDOM render method found');
            }
        }
        catch (e) {
            console.error('Error mounting React MFE', e);
        }
    }
}
customElements.define('mfe-react-17', MfeReact17);
export { MfeReact17 };
