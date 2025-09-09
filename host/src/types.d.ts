declare module 'widget-wrapper' {
  export class WidgetWrapper extends HTMLElement {
    // Add any specific methods if needed
  }
  export interface Manifest {
    entry: string;
    element: string;
    version: string;
  }
}
