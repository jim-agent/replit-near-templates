//! Counter Contract
//! 
//! A simple counter that can be incremented, decremented, and reset.

use near_sdk::borsh::{BorshDeserialize, BorshSerialize};
use near_sdk::{env, log, near_bindgen, AccountId};

#[near_bindgen]
#[derive(BorshDeserialize, BorshSerialize, Default)]
#[borsh(crate = "near_sdk::borsh")]
pub struct Counter {
    value: i32,
}

#[near_bindgen]
impl Counter {
    /// Get the current counter value
    pub fn get_count(&self) -> i32 {
        self.value
    }

    /// Increment the counter by 1
    pub fn increment(&mut self) -> i32 {
        self.value += 1;
        log!("Counter incremented to {}", self.value);
        self.value
    }

    /// Decrement the counter by 1
    pub fn decrement(&mut self) -> i32 {
        self.value -= 1;
        log!("Counter decremented to {}", self.value);
        self.value
    }

    /// Reset the counter to 0
    pub fn reset(&mut self) -> i32 {
        self.value = 0;
        log!("Counter reset by {}", env::predecessor_account_id());
        self.value
    }

    /// Get the last caller
    pub fn last_caller(&self) -> AccountId {
        env::predecessor_account_id()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_increment() {
        let mut counter = Counter::default();
        assert_eq!(counter.get_count(), 0);
        counter.increment();
        assert_eq!(counter.get_count(), 1);
    }

    #[test]
    fn test_decrement() {
        let mut counter = Counter::default();
        counter.increment();
        counter.increment();
        counter.decrement();
        assert_eq!(counter.get_count(), 1);
    }

    #[test]
    fn test_reset() {
        let mut counter = Counter::default();
        counter.increment();
        counter.increment();
        counter.reset();
        assert_eq!(counter.get_count(), 0);
    }
}
