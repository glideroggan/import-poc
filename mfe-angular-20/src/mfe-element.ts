import { createCustomElement } from '@angular/elements';
import { ApplicationRef, Component, EnvironmentInjector, Input, signal, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

type Account = { id: number; name: string; balance: number; type: 'checking'|'savings'|'investment'; txCount?: number; lastActivity?: string };

@Component({
  selector: 'mfe-angular-20',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `
    <div class="app">
      <header class="header">
        <h2>Account Overview</h2>
        <p class="subtitle">Angular 20 MFE</p>
      </header>
      <div class="accounts-grid">
        <div class="account-card {{a.type}}" *ngFor="let a of accounts()">
          <div class="account-header">
            <h3>{{a.name}}</h3>
            <span class="account-type">{{a.type}}</span>
          </div>
          <div class="balance-section">
            <span class="balance-label">Current Balance</span>
            <span class="balance-amount">{{format(a.balance)}}</span>
          </div>
          <div class="actions">
            <button class="btn-primary" (click)="viewDetails(a, $event)">View Details</button>
            <button class="btn-secondary">Transfer</button>
          </div>
        </div>
      </div>
      <div class="summary">
        <div class="summary-item">
          <span>Total Balance</span>
          <span class="total-amount">{{format(total())}}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .app { padding:20px; max-width:800px; margin:0 auto; background:#f8f9fa; border-radius:12px; box-shadow:0 4px 6px rgba(0,0,0,0.1); }
    .header { text-align:center; margin-bottom:30px; padding-bottom:20px; border-bottom:2px solid #e9ecef; }
    .header h2 { margin:0 0 8px 0; color:#2c3e50; font-size:28px; font-weight:600 }
    .subtitle { margin:0; color:#6c757d; font-size:14px; font-weight:500; text-transform:uppercase; letter-spacing:1px }
    .accounts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:20px; margin-bottom:30px }
    .account-card { background:#fff; border-radius:12px; padding:24px; box-shadow:0 2px 8px rgba(0,0,0,0.1); border:1px solid #e9ecef; transition:transform .2s, box-shadow .2s }
    .account-card:hover { transform:translateY(-2px); box-shadow:0 4px 16px rgba(0,0,0,0.15) }
    .account-card.checking { border-left:4px solid #007bff }
    .account-card.savings { border-left:4px solid #28a745 }
    .account-card.investment { border-left:4px solid #ffc107 }
    .account-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px }
    .account-header h3 { margin:0; color:#2c3e50; font-size:18px; font-weight:600 }
    .account-type { background:#f8f9fa; color:#6c757d; padding:4px 8px; border-radius:6px; font-size:12px; font-weight:500; text-transform:capitalize }
    .balance-section { margin-bottom:20px }
    .balance-label { display:block; color:#6c757d; font-size:14px; margin-bottom:4px }
    .balance-amount { display:block; color:#2c3e50; font-size:24px; font-weight:700 }
    .actions { display:flex; gap:12px }
    .btn-primary,.btn-secondary { flex:1; padding:10px 16px; border:none; border-radius:8px; font-size:14px; font-weight:500; cursor:pointer; transition:all .2s }
    .btn-primary { background:#007bff; color:#fff }
    .btn-primary:hover { background:#0056b3 }
    .btn-secondary { background:#6c757d; color:#fff }
    .btn-secondary:hover { background:#545b62 }
    .summary { background:#fff; border-radius:12px; padding:24px; box-shadow:0 2px 8px rgba(0,0,0,0.1); border:1px solid #e9ecef }
    .summary-item { display:flex; justify-content:space-between; align-items:center }
    .summary-item span:first-child { color:#6c757d; font-size:16px; font-weight:500 }
    .total-amount { color:#2c3e50; font-size:28px; font-weight:700 }
  `]
})
export class MfeAngular20Component {
  accounts = signal<Account[]>([
    { id: 1, name: 'Checking Account', balance: 2500.5, type: 'checking', txCount: 4, lastActivity: '2 days ago' },
    { id: 2, name: 'Savings Account', balance: 15000.0, type: 'savings', txCount: 0, lastActivity: '20 days ago' },
    { id: 3, name: 'Investment Account', balance: 50000.0, type: 'investment', txCount: 12, lastActivity: '1 day ago' },
  ]);

  format(amount: number) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  total() { return this.accounts().reduce((s, a) => s + a.balance, 0); }

  async viewDetails(account: Account, ev: Event) {
    try {
      const mod = await import('widget-wrapper' as any);
  const openSharedModal = (mod as any).openSharedModal || (mod as any).default?.openSharedModal;
      if (!openSharedModal) {
        throw new Error('openSharedModal not found');
      }
      const anchor = this.findWidgetWrapper(ev.target as HTMLElement) || document.body;
  const modalEl = openSharedModal(anchor, {
        title: `Transactions for ${account.name}`,
        amount: this.format(account.balance),
        description: 'No transactions in this POC (Angular 20)'
      });
    } catch {
      alert(`Details for ${account.name} - ${this.format(account.balance)}`);
    }
  }

  private findWidgetWrapper(el: HTMLElement | null): HTMLElement | null {
    let current: any = el;
    while (current) {
      const root = current.getRootNode?.();
      if (root && (root as ShadowRoot).host) {
        const host = (root as ShadowRoot).host as HTMLElement;
        if (host.tagName?.toLowerCase() === 'widget-wrapper') return host;
        current = host;
        continue;
      }
      return current.closest?.('widget-wrapper') || null;
    }
    return null;
  }
}

export function defineMfeAngular20(injector: EnvironmentInjector) {
  const element = createCustomElement(MfeAngular20Component, { injector });
  if (!customElements.get('mfe-angular-20')) {
    customElements.define('mfe-angular-20', element);
  }
}
