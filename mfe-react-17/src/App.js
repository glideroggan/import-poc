import React, { useState } from 'react';
import './App.css';
const App = () => {
    const [accounts] = useState([
        { id: 1, name: 'Checking Account', balance: 2500.5, type: 'checking' },
        { id: 2, name: 'Savings Account', balance: 15000.0, type: 'savings' },
        { id: 3, name: 'Investment Account', balance: 50000.0, type: 'investment' }
    ]);
    const formatCurrency = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    const findWidgetWrapper = (el) => {
        let current = el;
        while (current) {
            try {
                const root = current.getRootNode && current.getRootNode();
                if (root && root.host) {
                    const host = root.host;
                    if (host && host.tagName && host.tagName.toLowerCase() === 'widget-wrapper')
                        return host;
                    current = host;
                    continue;
                }
                if (current.closest)
                    return current.closest('widget-wrapper');
                return null;
            }
            catch (e) {
                return null;
            }
        }
        return null;
    };
    const openDetails = async (account, event) => {
        try {
            const { openSharedModal } = await import('mfe-helpers/modal');
            const anchor = findWidgetWrapper(event.currentTarget) || document.body;
            openSharedModal(anchor, {
                title: `Transactions for ${account.name}`,
                amount: formatCurrency(account.balance),
                description: 'No transactions in this POC (React 17)'
            });
        }
        catch (e) {
            alert(`Details for ${account.name} - ${formatCurrency(account.balance)}`);
        }
    };
    return (React.createElement("div", { className: "app" },
        React.createElement("header", { className: "header" },
            React.createElement("h2", null, "Account Overview"),
            React.createElement("p", { className: "subtitle" }, "React 17 MFE")),
        React.createElement("div", { className: "accounts-grid" }, accounts.map(account => (React.createElement("div", { key: account.id, className: `account-card ${account.type}` },
            React.createElement("div", { className: "account-header" },
                React.createElement("h3", null, account.name),
                React.createElement("span", { className: "account-type" }, account.type)),
            React.createElement("div", { className: "balance-section" },
                React.createElement("span", { className: "balance-label" }, "Current Balance"),
                React.createElement("span", { className: "balance-amount" }, formatCurrency(account.balance))),
            React.createElement("div", { className: "actions" },
                React.createElement("button", { className: "btn-primary", onClick: (e) => openDetails(account, e) }, "View Details"),
                React.createElement("button", { className: "btn-secondary" }, "Transfer")))))),
        React.createElement("div", { className: "summary" },
            React.createElement("div", { className: "summary-item" },
                React.createElement("span", null, "Total Balance"),
                React.createElement("span", { className: "total-amount" }, formatCurrency(accounts.reduce((sum, acc) => sum + acc.balance, 0)))))));
};
export default App;
