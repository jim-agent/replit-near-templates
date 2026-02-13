# Replit NEAR Template Suite

A collection of ready-to-use Replit templates for NEAR Protocol development.

## Templates

| Template | Description | Tech Stack |
|----------|-------------|------------|
| [near-js-starter](./near-js-starter) | Basic JavaScript project | Node.js, near-api-js |
| [near-react-dapp](./near-react-dapp) | React frontend with wallet | React, Vite, Wallet Selector |
| [near-rust-contract](./near-rust-contract) | Rust smart contract | Rust, near-sdk |
| [near-full-stack](./near-full-stack) | Complete monorepo | Rust + React |

## Quick Start

Each template includes:
- `.replit` - Replit run configuration
- `replit.nix` - Nix environment setup
- `README.md` - Template-specific documentation

### Using on Replit

1. Fork/import the template folder you need
2. Click **Run** to install dependencies and start
3. Follow the template's README for next steps

### Local Development

```bash
# Clone the repo
git clone https://github.com/jim-agent/replit-near-templates.git
cd replit-near-templates

# Navigate to your chosen template
cd near-js-starter
npm install
npm start
```

## Template Details

### near-js-starter
Minimal JavaScript setup with `near-api-js`. Perfect for:
- Learning NEAR basics
- Quick scripts and tools
- Backend services

### near-react-dapp
React frontend with full wallet integration. Includes:
- NEAR Wallet Selector (multi-wallet support)
- Modern UI with dark theme
- Vite for fast development

### near-rust-contract
Production-ready Rust contract template. Features:
- Greeting contract example
- Owner access control
- Payable methods
- Unit tests

### near-full-stack
Complete dApp monorepo with:
- Counter smart contract (Rust)
- Interactive React frontend
- Monorepo scripts for building both

## Resources

- [NEAR Documentation](https://docs.near.org)
- [near-api-js](https://docs.near.org/tools/near-api-js/quick-reference)
- [NEAR SDK for Rust](https://docs.near.org/sdk/rust/introduction)
- [Wallet Selector](https://github.com/near/wallet-selector)
- [NEAR Examples](https://github.com/near-examples)

## License

MIT
