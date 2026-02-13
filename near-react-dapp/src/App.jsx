import React, { useEffect, useState, useCallback } from 'react';
import { setupWalletSelector } from '@near-wallet-selector/core';
import { setupModal } from '@near-wallet-selector/modal-ui';
import { setupMyNearWallet } from '@near-wallet-selector/my-near-wallet';
import { setupHereWallet } from '@near-wallet-selector/here-wallet';
import '@near-wallet-selector/modal-ui/styles.css';

const CONTRACT_ID = 'guest-book.testnet';

export default function App() {
  const [selector, setSelector] = useState(null);
  const [modal, setModal] = useState(null);
  const [accountId, setAccountId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setupWalletSelector({
      network: 'testnet',
      modules: [
        setupMyNearWallet(),
        setupHereWallet(),
      ],
    }).then((selector) => {
      setSelector(selector);
      const modal = setupModal(selector, {
        contractId: CONTRACT_ID,
      });
      setModal(modal);

      const state = selector.store.getState();
      const accounts = state.accounts;
      if (accounts.length > 0) {
        setAccountId(accounts[0].accountId);
      }

      selector.store.observable.subscribe((state) => {
        const accounts = state.accounts;
        setAccountId(accounts.length > 0 ? accounts[0].accountId : null);
      });

      setLoading(false);
    });
  }, []);

  const handleSignIn = useCallback(() => {
    modal?.show();
  }, [modal]);

  const handleSignOut = useCallback(async () => {
    const wallet = await selector.wallet();
    await wallet.signOut();
  }, [selector]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>🚀 NEAR React dApp</h1>
        <p>Connect your wallet to get started</p>
      </header>

      <main>
        {accountId ? (
          <div className="card">
            <h2>Welcome!</h2>
            <p className="account">Connected as: <strong>{accountId}</strong></p>
            <button onClick={handleSignOut} className="btn btn-secondary">
              Sign Out
            </button>
          </div>
        ) : (
          <div className="card">
            <h2>Not Connected</h2>
            <p>Connect your NEAR wallet to interact with the blockchain</p>
            <button onClick={handleSignIn} className="btn btn-primary">
              Connect Wallet
            </button>
          </div>
        )}

        <div className="info">
          <h3>What's Next?</h3>
          <ul>
            <li>Modify <code>CONTRACT_ID</code> to point to your contract</li>
            <li>Add contract interaction methods</li>
            <li>Build your dApp UI</li>
          </ul>
        </div>
      </main>

      <footer>
        <p>Built with NEAR Wallet Selector • <a href="https://docs.near.org">NEAR Docs</a></p>
      </footer>
    </div>
  );
}
