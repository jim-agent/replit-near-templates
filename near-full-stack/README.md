# NEAR Full-Stack dApp

Complete full-stack template with Rust smart contract and React frontend monorepo.

## Quick Start

1. Click **Run** to start the frontend dev server
2. Build the contract: `npm run build:contract`
3. Deploy to testnet and update `CONTRACT_ID` in frontend

## Project Structure

```
├── contract/                 # Rust smart contract
│   ├── src/
│   │   └── lib.rs           # Counter contract
│   └── Cargo.toml           # Rust dependencies
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── App.jsx          # Main component
│   │   ├── main.jsx         # Entry point
│   │   └── styles.css       # Styling
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json             # Root scripts
├── .replit                  # Replit config
└── replit.nix               # Nix environment
```

## Development Workflow

### 1. Build the Contract

```bash
npm run build:contract
# or
cd contract && cargo near build
```

### 2. Deploy to Testnet

```bash
# Create account for contract
near create-account counter.your-account.testnet --useFaucet

# Deploy
near deploy counter.your-account.testnet \
  contract/target/wasm32-unknown-unknown/release/counter_contract.wasm

# Contract auto-initializes with default values
```

### 3. Update Frontend

Edit `frontend/src/App.jsx`:

```javascript
const CONTRACT_ID = 'counter.your-account.testnet';
```

### 4. Run Frontend

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend dev server |
| `npm run build:contract` | Build Rust contract |
| `npm run build:frontend` | Build frontend for production |
| `npm run build:all` | Build contract + frontend |
| `npm run test:contract` | Run contract tests |

## Contract API

### View Methods

```bash
near view counter.testnet get_count
```

### Change Methods

```bash
# Increment
near call counter.testnet increment --accountId you.testnet

# Decrement  
near call counter.testnet decrement --accountId you.testnet

# Reset
near call counter.testnet reset --accountId you.testnet
```

## Customization

### Adding Contract Methods

1. Edit `contract/src/lib.rs`
2. Rebuild: `npm run build:contract`
3. Redeploy (or migrate)
4. Update frontend to call new methods

### Frontend Styling

All styles are in `frontend/src/styles.css`. The design uses:
- Dark gradient background
- NEAR brand green (#00ec97)
- Responsive layout

## Production Deployment

### Contract (Mainnet)

```bash
# Update network in commands
near deploy counter.near contract/target/.../counter_contract.wasm
```

### Frontend

```bash
npm run build:frontend
# Deploy frontend/dist to your hosting (Vercel, Netlify, etc.)
```

Update the network in `App.jsx`:
```javascript
network: 'mainnet',
```

## Resources

- [NEAR SDK for Rust](https://docs.near.org/sdk/rust/introduction)
- [Wallet Selector](https://github.com/near/wallet-selector)
- [NEAR Documentation](https://docs.near.org)

## License

MIT
