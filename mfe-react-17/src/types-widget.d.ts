declare module 'widget-wrapper' {
  export function openSharedModal(anchor: HTMLElement, opts: { title: string; amount?: string; description?: string }): void;
  export const SharedModal: any;
}
