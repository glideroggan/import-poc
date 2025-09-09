import { useState } from 'react'
import './App.css'

function App() {
  const [accounts] = useState([
    { id: 1, name: 'Checking Account', balance: 2500.5, type: 'checking', txCount: 4, lastActivity: '2 days ago' },
    { id: 2, name: 'Savings Account', balance: 15000.0, type: 'savings', txCount: 0, lastActivity: '20 days ago' },
    { id: 3, name: 'Investment Account', balance: 50000.0, type: 'investment', txCount: 12, lastActivity: '1 day ago' }
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const findWidgetWrapper = (el: HTMLElement | EventTarget | null): HTMLElement | null => {
    let current: any = el;
    while (current) {
      try {
        const root = (current as HTMLElement).getRootNode && (current as HTMLElement).getRootNode();
        if (root && (root as ShadowRoot).host) {
          const host = (root as ShadowRoot).host as HTMLElement;
          if (host && host.tagName && host.tagName.toLowerCase() === 'widget-wrapper') return host;
          current = host;
          continue;
        }
        // reached document
        if ((current as HTMLElement).closest) return (current as HTMLElement).closest('widget-wrapper');
        return null;
      } catch (e) {
        return null;
      }
    }
    return null;
  };

  const openDetails = async (account: any, event: any) => {
    try {
      const { openSharedModal } = await import('widget-wrapper');

      // Find the widget-wrapper by traversing shadow roots from the event target
      const anchor = findWidgetWrapper(event.currentTarget as HTMLElement) || document.body;

      openSharedModal(anchor, {
        title: `Transactions for ${account.name}`,
        amount: formatCurrency(account.balance),
        description: 'No transactions in this POC'
      });
    } catch (e) {
      alert(`Details for ${account.name} - ${formatCurrency(account.balance)}`);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h2>Account Overview</h2>
        <p className="subtitle">React 19 MFE</p>
      </header>
      
      <div className="accounts-grid">
        {accounts.map(account => (
          <div key={account.id} className={`account-card ${account.type}`}>
            <div className="account-header">
              <h3>{account.name}</h3>
              <span className="account-type">{account.type}</span>
            </div>
            <div className="balance-section">
              <span className="balance-label">Current Balance</span>
              <span className="balance-amount">{formatCurrency(account.balance)}</span>
            </div>
            <div className="meta">
              <span className="tx-count">{account.txCount} tx</span>
              <span className="last-activity">{account.lastActivity}</span>
            </div>
            <div className="actions">
              <button className="btn-primary" onClick={(e) => openDetails(account, e)}>View Details</button>
              <button className="btn-secondary">Send</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="summary">
        <div className="summary-item">
          <span>Total Balance</span>
          <span className="total-amount">{formatCurrency(accounts.reduce((sum, acc) => sum + acc.balance, 0))}</span>
        </div>
      </div>
    </div>
  )
}

export default App
