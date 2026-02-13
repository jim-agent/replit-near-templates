//! NEAR Smart Contract Template
//! 
//! A simple greeting contract demonstrating basic NEAR contract patterns.

use near_sdk::borsh::{BorshDeserialize, BorshSerialize};
use near_sdk::{env, log, near_bindgen, AccountId, NearToken, PanicOnDefault};

/// Main contract structure
#[near_bindgen]
#[derive(BorshDeserialize, BorshSerialize, PanicOnDefault)]
#[borsh(crate = "near_sdk::borsh")]
pub struct Contract {
    greeting: String,
    owner: AccountId,
}

#[near_bindgen]
impl Contract {
    /// Initialize the contract with a greeting
    #[init]
    pub fn new(greeting: String) -> Self {
        Self {
            greeting,
            owner: env::predecessor_account_id(),
        }
    }

    /// Get the current greeting
    pub fn get_greeting(&self) -> String {
        self.greeting.clone()
    }

    /// Set a new greeting (only owner)
    pub fn set_greeting(&mut self, greeting: String) {
        assert_eq!(
            env::predecessor_account_id(),
            self.owner,
            "Only the owner can set the greeting"
        );
        log!("Changing greeting from '{}' to '{}'", self.greeting, greeting);
        self.greeting = greeting;
    }

    /// Get the contract owner
    pub fn get_owner(&self) -> AccountId {
        self.owner.clone()
    }

    /// Example payable method
    #[payable]
    pub fn donate(&mut self) -> NearToken {
        let amount = env::attached_deposit();
        log!(
            "{} donated {}",
            env::predecessor_account_id(),
            amount
        );
        amount
    }
}

// Unit tests
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_new() {
        let contract = Contract::new("Hello".to_string());
        assert_eq!(contract.get_greeting(), "Hello");
    }

    #[test]
    fn test_get_greeting() {
        let contract = Contract::new("Howdy".to_string());
        assert_eq!(contract.get_greeting(), "Howdy");
    }
}
