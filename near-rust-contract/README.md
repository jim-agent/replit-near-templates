# NEAR Rust Smart Contract

Rust smart contract template for NEAR Protocol using `near-sdk`.

## Quick Start

1. Click **Run** to build the contract
2. Find the compiled WASM in `target/wasm32-unknown-unknown/release/`
3. Deploy to testnet using NEAR CLI

## Prerequisites

Install `cargo-near` for easier building:

```bash
cargo install cargo-near
```

## Building

```bash
# Build optimized WASM
cargo near build

# Or standard cargo build
cargo build --target wasm32-unknown-unknown --release
```

## Testing

```bash
# Run unit tests
cargo test

# Run with output
cargo test -- --nocapture
```

## Deployment

```bash
# Create a testnet account (if needed)
near create-account your-contract.testnet --useFaucet

# Deploy the contract
near deploy your-contract.testnet target/wasm32-unknown-unknown/release/near_rust_contract.wasm

# Initialize
near call your-contract.testnet new '{"greeting": "Hello, NEAR!"}' --accountId your-account.testnet
```

## Project Structure

```
├── src/
│   └── lib.rs        # Contract code
├── Cargo.toml        # Rust dependencies
├── .replit           # Replit configuration
└── replit.nix        # Nix environment
```

## Contract Methods

### View Methods (free)

```bash
# Get greeting
near view your-contract.testnet get_greeting

# Get owner
near view your-contract.testnet get_owner
```

### Change Methods (require gas)

```bash
# Set greeting (owner only)
near call your-contract.testnet set_greeting '{"greeting": "New greeting"}' --accountId owner.testnet

# Donate (payable)
near call your-contract.testnet donate --accountId donor.testnet --deposit 1
```

## Key Concepts

### Storage

```rust
#[near_bindgen]
#[derive(BorshDeserialize, BorshSerialize)]
pub struct Contract {
    // Fields are stored on-chain
    data: String,
}
```

### Access Control

```rust
pub fn owner_only_method(&mut self) {
    assert_eq!(
        env::predecessor_account_id(),
        self.owner,
        "Unauthorized"
    );
    // ... method logic
}
```

### Payable Methods

```rust
#[payable]
pub fn accept_payment(&mut self) {
    let deposit = env::attached_deposit();
    // ... handle payment
}
```

## Resources

- [NEAR SDK Docs](https://docs.near.org/sdk/rust/introduction)
- [NEAR Examples](https://github.com/near-examples)
- [Rust on NEAR](https://docs.near.org/develop/contracts/rust/intro)

## License

MIT
