import React, { useState } from 'react'
import './App.css'

const App: React.FC = () => {
  const [accounts] = useState([
    { id: 1, name: 'Checking Account', balance: 2500.5, type: 'checking' },
    { id: 2, name: 'Savings Account', balance: 15000.0, type: 'savings' },
    { id: 3, name: 'Investment Account', balance: 50000.0, type: 'investment' }
  ])

  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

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
      const { openSharedModal } = await import('widget-wrapper')
      const anchor = findWidgetWrapper(event.currentTarget as HTMLElement) || document.body
      openSharedModal(anchor, {
        title: `Transactions for ${account.name}`,
        amount: formatCurrency(account.balance),
        description: 'No transactions in this POC (React 17)'
      })
    } catch (e) {
      alert(`Details for ${account.name} - ${formatCurrency(account.balance)}`)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h2>Account Overview</h2>
        <p className="subtitle">React 17 MFE</p>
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
            <div className="actions">
              <button className="btn-primary" onClick={(e) => openDetails(account, e)}>View Details</button>
              <button className="btn-secondary">Transfer</button>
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
