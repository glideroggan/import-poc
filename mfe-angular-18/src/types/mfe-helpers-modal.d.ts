declare module 'mfe-helpers/modal' {
  export function openSharedModal(anchor: HTMLElement, opts: { title?: string; amount?: string; description?: string }): HTMLElement;
}
