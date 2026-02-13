# NEAR React dApp

React frontend template with NEAR wallet connection using Wallet Selector.

## Quick Start

1. Click **Run** to start the development server
2. Open the app and click "Connect Wallet"
3. Choose your preferred NEAR wallet

## What's Included

- **React 18** with Vite for fast development
- **NEAR Wallet Selector** for multi-wallet support
- Pre-configured wallets: MyNearWallet, HERE Wallet
- Modern, responsive UI with dark theme
- Testnet configuration

## Project Structure

```
├── src/
│   ├── App.jsx       # Main component with wallet logic
│   ├── main.jsx      # React entry point
│   └── styles.css    # Styling
├── index.html        # HTML template
├── vite.config.js    # Vite configuration
├── package.json      # Dependencies
├── .replit           # Replit configuration
└── replit.nix        # Nix environment
```

## Customization

### Change Contract ID

Edit `CONTRACT_ID` in `src/App.jsx`:

```javascript
const CONTRACT_ID = 'your-contract.testnet';
```

### Call Contract Methods

```javascript
// View method (read-only)
const wallet = await selector.wallet();
const result = await wallet.viewMethod({
  contractId: CONTRACT_ID,
  method: 'get_data',
  args: {},
});

// Change method (requires signature)
await wallet.signAndSendTransaction({
  actions: [{
    type: 'FunctionCall',
    params: {
      methodName: 'set_data',
      args: { value: 'hello' },
      gas: '30000000000000',
      deposit: '0',
    },
  }],
});
```

### Add More Wallets

```javascript
import { setupSender } from '@near-wallet-selector/sender';
import { setupMeteorWallet } from '@near-wallet-selector/meteor-wallet';

// In setupWalletSelector:
modules: [
  setupMyNearWallet(),
  setupHereWallet(),
  setupSender(),
  setupMeteorWallet(),
],
```

## Switching to Mainnet

Update the network in `App.jsx`:

```javascript
setupWalletSelector({
  network: 'mainnet',  // Change from 'testnet'
  modules: [...],
});
```

## Resources

- [Wallet Selector Docs](https://github.com/near/wallet-selector)
- [NEAR React Examples](https://github.com/near-examples)
- [NEAR Documentation](https://docs.near.org)

## License

MIT
