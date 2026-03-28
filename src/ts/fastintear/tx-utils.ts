// tx-utils.ts
// ==========================================
import type { TxStatus } from "fastintear";

/**
 * Result type returned by fastintear's sendTx when using wallet adapter.
 * This is NOT a TxStatus - it's the wallet's response.
 */
export interface WalletTxResult {
  url?: string;
  outcomes?: Array<Map<string, any>>;
  rejected?: boolean;
  error?: string;
}

/**
 * Convert a Map to a plain object for JSON serialization
 */
function mapToObject(map: Map<string, any>): Record<string, any> {
  const obj: Record<string, any> = {};
  for (const [key, value] of map.entries()) {
    obj[key] = value;
  }
  return obj;
}

/**
 * Custom JSON serializer that handles Map objects
 */
export function serializeTxResult(result: unknown): string {
  return JSON.stringify(result, (key, value) => {
    if (value instanceof Map) {
      return mapToObject(value);
    }
    return value;
  }, 2);
}

/**
 * Check the result from fastintear's sendTx().
 * 
 * IMPORTANT: sendTx does NOT return TxStatus directly!
 * It returns WalletTxResult (wallet response) or RPC response.
 * 
 * For proper tx status tracking, use nearClient.onTx() callback instead.
 * 
 * @param result - The raw result from sendTx
 * @returns Object with ok status, parsed result, and error info
 */
export function checkTxResult(result: unknown): {
  ok: boolean;
  txResult?: WalletTxResult;
  error?: string;
} {
  // Check if it's a wallet result (has rejected, outcomes, or error properties)
  const isWalletResult =
    typeof result === "object" &&
    result !== null &&
    (typeof (result as any).rejected === "boolean" ||
      Array.isArray((result as any).outcomes) ||
      typeof (result as any).error === "string");

  if (!isWalletResult) {
    return {
      ok: false,
      error: `Unexpected sendTx result shape: ${typeof result}`,
    };
  }

  const txResult = result as WalletTxResult;

  // Check for rejection
  if (txResult.rejected) {
    return {
      ok: false,
      txResult,
      error: "Transaction rejected by user",
    };
  }

  // Check for error
  if (txResult.error) {
    return {
      ok: false,
      txResult,
      error: `Transaction error: ${txResult.error}`,
    };
  }

  // Check for outcomes (need to inspect each outcome for success/failure)
  if (txResult.outcomes && txResult.outcomes.length > 0) {
    for (const outcomeMap of txResult.outcomes) {
      // Convert Map to object for easier access
      const outcomeObj = mapToObject(outcomeMap);
      
      // Check top-level status first (this is where the error is in your case)
      if (outcomeObj.status && typeof outcomeObj.status === "object") {
        if ("Failure" in outcomeObj.status) {
          const failure = outcomeObj.status.Failure;
          const failureMsg = failure?.ActionError?.kind?.FunctionCallError?.ExecutionError 
            ?? failure?.ActionError?.kind?.FunctionCallError?.CompilationError 
            ?? failure?.ActionError?.output 
            ?? JSON.stringify(failure);
          return {
            ok: false,
            txResult,
            error: `Transaction failed: ${failureMsg}`,
          };
        }
      }
      
      // Check receipt_outcomes for Failure status
      const receiptOutcomes = outcomeObj.receipt_outcomes;
      if (receiptOutcomes && Array.isArray(receiptOutcomes)) {
        for (const receipt of receiptOutcomes) {
          const outcome = receipt?.outcome;
          if (outcome?.status && typeof outcome.status === "object") {
            if ("Failure" in outcome.status) {
              const failureMsg = outcome.status.Failure?.ActionError?.kind?.FunctionCallError?.ExecutionError 
                ?? outcome.status.Failure?.ActionError?.output 
                ?? JSON.stringify(outcome.status.Failure);
              return {
                ok: false,
                txResult,
                error: `Transaction failed: ${failureMsg}`,
              };
            }
          }
        }
      }
      
      // Also check transaction outcome for Failure
      const txOutcome = outcomeObj.transaction;
      if (txOutcome?.outcome?.status) {
        const status = txOutcome.outcome.status;
        if (typeof status === "object" && "Failure" in status) {
          return {
            ok: false,
            txResult,
            error: "Transaction failed on chain",
          };
        }
      }
    }

    // No failures found - success
    return {
      ok: true,
      txResult,
    };
  }

  // Unknown state
  return {
    ok: false,
    txResult,
    error: "Transaction result has no outcomes, error, or rejection status",
  };
}

/**
 * Alternative: Get tx status from transaction history by txId.
 * Use this if you need the actual TxStatus object.
 */
export function getTxStatusFromHistory(
  txId: string,
  txHistory: Record<string, TxStatus>
): { ok: boolean; tx?: TxStatus; error?: string } {
  const tx = txHistory[txId];

  if (!tx) {
    return {
      ok: false,
      error: `Transaction ${txId} not found in history`,
    };
  }

  const errorStatuses = ["Error", "ErrorAfterIncluded", "RejectedByUser"];
  const successStatuses = ["Executed", "Included"];

  if (errorStatuses.includes(tx.status!)) {
    return {
      ok: false,
      tx,
      error: `Transaction failed: ${tx.status}`,
    };
  }

  if (successStatuses.includes(tx.status!)) {
    return {
      ok: true,
      tx,
    };
  }

  return {
    ok: false,
    tx,
    error: `Transaction pending: ${tx.status}`,
  };
}
// ==========================================
