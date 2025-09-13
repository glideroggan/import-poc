// Simple framework-less widget definition
class MfeVanillaEl extends HTMLElement {
  shadow = this.attachShadow({ mode: 'open' })
  connectedCallback() {
    this.render()
  }
  disconnectedCallback() {}
  render() {
    this.shadow.innerHTML = `
      <style>
        :host{display:block;font:14px system-ui}
        button{padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;cursor:pointer}
        button:hover{background:#f8fafc}
      </style>
      <div>
        <h3>Vanilla Widget</h3>
        <p>No framework, just a custom element.</p>
        <button id="open">Open shared modal</button>
      </div>
    `
    this.shadow.getElementById('open')?.addEventListener('click', async () => {
      // From within the wrapper's shadow tree, closest('widget-wrapper') won't work.
      // Use the shadow root host when available; fall back to document lookup.
      const root = this.getRootNode() as Document | ShadowRoot
      const wrapper = (root as ShadowRoot).host
        ? ((root as ShadowRoot).host as HTMLElement)
        : (this.closest?.('widget-wrapper') as HTMLElement | null) || document.querySelector('widget-wrapper')

      const modal = await import('mfe-helpers/modal')
      modal.openSharedModal(wrapper || document.body, { title: 'Hello', description: 'From vanilla MFE' })
    })
  }
}

customElements.define('mfe-vanilla', MfeVanillaEl)

// Register with wrapper by element tag name
;(globalThis as any).MFE_DEFINE = { element: 'mfe-vanilla' }
