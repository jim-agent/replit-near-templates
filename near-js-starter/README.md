# NEAR JavaScript Starter

Basic JavaScript project template for NEAR Protocol development using `near-api-js`.

## Quick Start

1. Click **Run** to install dependencies and execute the example
2. Edit `src/index.js` to customize your application

## What's Included

- **near-api-js** - Official NEAR JavaScript SDK
- Pre-configured Testnet connection
- Example account balance query
- Example contract state query

## Project Structure

```
├── src/
│   └── index.js      # Main application entry point
├── package.json      # Dependencies and scripts
├── .replit           # Replit configuration
└── replit.nix        # Nix environment setup
```

## Common Operations

### Connect to NEAR

```javascript
const { connect, keyStores } = require("near-api-js");

const near = await connect({
  networkId: "testnet",
  keyStore: new keyStores.InMemoryKeyStore(),
  nodeUrl: "https://rpc.testnet.near.org",
});
```

### Query Account Balance

```javascript
const account = await near.account("your-account.testnet");
const balance = await account.getAccountBalance();
```

### Call a Contract View Method

```javascript
const result = await account.viewFunction({
  contractId: "contract.testnet",
  methodName: "get_greeting",
  args: {},
});
```

## Resources

- [NEAR Documentation](https://docs.near.org)
- [near-api-js Docs](https://docs.near.org/tools/near-api-js/quick-reference)
- [NEAR Examples](https://github.com/near-examples)

## License

MIT
