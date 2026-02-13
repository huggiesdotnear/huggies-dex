type BALANCE_CHANGES = {
  // keys are token contract IDs like "wrap.near", values are string balances
  [token: string]: string;
};

export type TRADE_SWAP = {
  balance_changes: BALANCE_CHANGES;
  block_height: number;
  block_timestamp_nanosec: string;
  receipt_id: string;
  trader: string;
  transaction_id: string;
};