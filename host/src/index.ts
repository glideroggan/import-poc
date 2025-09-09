// Host application entry point
import { WidgetWrapper } from 'widget-wrapper';

console.log('Host application loaded');

// Prevent tree shaking of WidgetWrapper
console.log('WidgetWrapper loaded:', WidgetWrapper);

// Basic web component for testing
class HostApp extends HTMLElement {
    connectedCallback() {
        this.innerHTML = '<p>Host is running</p>';
    }
}

customElements.define('host-app', HostApp);

// TODO: Load MFEs here
