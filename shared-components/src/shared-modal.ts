// Shared modal web component
const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      background: rgba(0,0,0,0.4);
    }
    .dialog {
      background: #fff;
      border-radius: 8px;
      padding: 20px;
      max-width: 520px;
      width: 95%;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    }
    .header { display:flex; justify-content:space-between; align-items:center; }
    .title { font-size:18px; font-weight:700; margin:0 }
    .close { background:transparent; border:none; font-size:18px; cursor:pointer }
    .body { margin-top:12px; }
    .field { margin-bottom:8px; }
    .label { color:#666; font-size:12px }
    .value { font-size:16px; font-weight:600 }
    .actions { display:flex; justify-content:flex-end; gap:8px; margin-top:16px }
    button { padding:8px 12px; border-radius:6px; border:none; cursor:pointer }
    .ok { background:#007bff; color:#fff }
  </style>
  <div class="dialog" role="dialog" aria-modal="true">
    <div class="header">
      <h3 class="title"></h3>
      <button class="close" aria-label="Close">×</button>
    </div>
    <div class="body">
      <div class="field"><div class="label">Amount</div><div class="value" id="amount"></div></div>
      <div class="field"><div class="label">Description</div><div id="description"></div></div>
    </div>
    <div class="actions">
      <button class="ok">Close</button>
    </div>
  </div>
`;

export class SharedModal extends HTMLElement {
  private root: ShadowRoot;
  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
    this.root.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    const titleEl = this.root.querySelector('.title') as HTMLElement;
    const amountEl = this.root.getElementById('amount') as HTMLElement;
    const descEl = this.root.getElementById('description') as HTMLElement;
    const closeBtn = this.root.querySelector('.close') as HTMLButtonElement;
    const okBtn = this.root.querySelector('.ok') as HTMLButtonElement;

    titleEl.textContent = this.getAttribute('title') || 'Details';
    amountEl.textContent = this.getAttribute('amount') || '';
    descEl.textContent = this.getAttribute('description') || '';

    const remove = () => { if (this.parentNode) this.parentNode.removeChild(this); };
    closeBtn.addEventListener('click', remove);
    okBtn.addEventListener('click', remove);

    // close on backdrop click
    this.addEventListener('click', (e) => {
      if (e.target === this) remove();
    });
  }
}

if (!customElements.get('shared-modal')) {
  customElements.define('shared-modal', SharedModal);
}

export function openSharedModal(anchor: HTMLElement, opts: { title?: string; amount?: string; description?: string }) {
  const modal = document.createElement('shared-modal') as SharedModal & HTMLElement;
  if (opts.title) modal.setAttribute('title', opts.title);
  if (opts.amount) modal.setAttribute('amount', opts.amount);
  if (opts.description) modal.setAttribute('description', opts.description);
  // Append to the wrapper's shadow root if available so it renders above its MFE content
  const target = (anchor as any).shadowRoot instanceof ShadowRoot ? (anchor as any).shadowRoot : anchor;
  target.appendChild(modal);
  return modal;
}
