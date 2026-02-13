import React, { useEffect, useState, useCallback } from 'react';
import { setupWalletSelector } from '@near-wallet-selector/core';
import { setupModal } from '@near-wallet-selector/modal-ui';
import { setupMyNearWallet } from '@near-wallet-selector/my-near-wallet';
import '@near-wallet-selector/modal-ui/styles.css';

// Update this to your deployed contract
const CONTRACT_ID = 'counter.your-account.testnet';

export default function App() {
  const [selector, setSelector] = useState(null);
  const [modal, setModal] = useState(null);
  const [accountId, setAccountId] = useState(null);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Initialize wallet selector
  useEffect(() => {
    setupWalletSelector({
      network: 'testnet',
      modules: [setupMyNearWallet()],
    }).then((selector) => {
      setSelector(selector);
      setModal(setupModal(selector, { contractId: CONTRACT_ID }));

      const state = selector.store.getState();
      if (state.accounts.length > 0) {
        setAccountId(state.accounts[0].accountId);
      }

      selector.store.observable.subscribe((state) => {
        setAccountId(state.accounts.length > 0 ? state.accounts[0].accountId : null);
      });

      setLoading(false);
    });
  }, []);

  // Fetch counter value
  const fetchCount = useCallback(async () => {
    if (!selector) return;
    try {
      const wallet = await selector.wallet();
      const result = await wallet.viewMethod({
        contractId: CONTRACT_ID,
        method: 'get_count',
      });
      setCount(result);
    } catch (e) {
      console.log('Error fetching count:', e);
    }
  }, [selector]);

  useEffect(() => {
    if (accountId) fetchCount();
  }, [accountId, fetchCount]);

  // Contract interactions
  const callMethod = async (method) => {
    setUpdating(true);
    try {
      const wallet = await selector.wallet();
      await wallet.signAndSendTransaction({
        actions: [{
          type: 'FunctionCall',
          params: {
            methodName: method,
            args: {},
            gas: '30000000000000',
            deposit: '0',
          },
        }],
      });
      await fetchCount();
    } catch (e) {
      console.error(e);
    }
    setUpdating(false);
  };

  const handleSignIn = () => modal?.show();
  const handleSignOut = async () => {
    const wallet = await selector.wallet();
    await wallet.signOut();
  };

  if (loading) {
    return <div className="container"><div className="loader">Loading...</div></div>;
  }

  return (
    <div className="container">
      <header>
        <h1>⚡ NEAR Counter</h1>
        <p>Full-stack dApp with Rust contract</p>
      </header>

      {accountId ? (
        <>
          <div className="wallet-info">
            <span>{accountId}</span>
            <button onClick={handleSignOut} className="btn-small">Sign Out</button>
          </div>

          <div className="counter-card">
            <div className="count">{count}</div>
            <div className="actions">
              <button 
                onClick={() => callMethod('decrement')} 
                disabled={updating}
                className="btn btn-action"
              >
                −
              </button>
              <button 
                onClick={() => callMethod('reset')} 
                disabled={updating}
                className="btn btn-reset"
              >
                Reset
              </button>
              <button 
                onClick={() => callMethod('increment')} 
                disabled={updating}
                className="btn btn-action"
              >
                +
              </button>
            </div>
            {updating && <p className="status">Processing...</p>}
          </div>
        </>
      ) : (
        <div className="card">
          <h2>Connect to Start</h2>
          <p>Connect your NEAR wallet to interact with the counter</p>
          <button onClick={handleSignIn} className="btn btn-primary">
            Connect Wallet
          </button>
        </div>
      )}

      <footer>
        <p>Contract: <code>{CONTRACT_ID}</code></p>
      </footer>
    </div>
  );
}
