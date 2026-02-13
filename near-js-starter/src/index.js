/**
 * NEAR JavaScript Starter Template
 * Basic example of connecting to NEAR and querying account info
 */

const { connect, keyStores } = require("near-api-js");

const config = {
  networkId: "testnet",
  keyStore: new keyStores.InMemoryKeyStore(),
  nodeUrl: "https://rpc.testnet.near.org",
  walletUrl: "https://testnet.mynearwallet.com/",
  helperUrl: "https://helper.testnet.near.org",
};

async function main() {
  console.log("🚀 Connecting to NEAR Testnet...\n");

  const near = await connect(config);
  
  // Example: Query an account
  const accountId = "example.testnet";
  
  try {
    const account = await near.account(accountId);
    const balance = await account.getAccountBalance();
    
    console.log(`Account: ${accountId}`);
    console.log(`Available Balance: ${balance.available} yoctoNEAR`);
    console.log(`Staked Balance: ${balance.staked} yoctoNEAR`);
  } catch (error) {
    console.log(`Account ${accountId} not found or error: ${error.message}`);
  }

  // Example: View contract state
  console.log("\n📋 Querying contract state...");
  
  try {
    const response = await near.connection.provider.query({
      request_type: "view_code",
      finality: "final",
      account_id: "guest-book.testnet",
    });
    console.log(`Contract code hash: ${response.hash}`);
  } catch (error) {
    console.log(`Error querying contract: ${error.message}`);
  }

  console.log("\n✅ Done! Modify this template to build your NEAR app.");
}

main().catch(console.error);
