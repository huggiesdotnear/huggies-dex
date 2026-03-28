// tx-utils.ts
// ==========================================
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
  return JSON.stringify(result, (_key, value) => {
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
 * @returns Object with ok status and error info
 */
export function checkTxResult(result: unknown): {
  ok: boolean;
  error?: string;
} {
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

  if (txResult.rejected) {
    return { ok: false, error: "Transaction rejected by user" };
  }

  if (txResult.error) {
    return { ok: false, error: `Transaction error: ${txResult.error}` };
  }

  if (txResult.outcomes && txResult.outcomes.length > 0) {
    for (const outcomeMap of txResult.outcomes) {
      const outcomeObj = mapToObject(outcomeMap);

      // Check top-level status
      if (outcomeObj.status && typeof outcomeObj.status === "object") {
        if ("Failure" in outcomeObj.status) {
          const failure = outcomeObj.status.Failure;
          const failureMsg =
            failure?.ActionError?.kind?.FunctionCallError?.ExecutionError ??
            failure?.ActionError?.kind?.FunctionCallError?.CompilationError ??
            failure?.ActionError?.output ??
            JSON.stringify(failure);
          return { ok: false, error: `Transaction failed: ${failureMsg}` };
        }
      }

      // Check receipt_outcomes
      const receiptOutcomes = outcomeObj.receipt_outcomes;
      if (receiptOutcomes && Array.isArray(receiptOutcomes)) {
        for (const receipt of receiptOutcomes) {
          const outcome = receipt?.outcome;
          if (outcome?.status && typeof outcome.status === "object") {
            if ("Failure" in outcome.status) {
              const failureMsg =
                outcome.status.Failure?.ActionError?.kind?.FunctionCallError
                  ?.ExecutionError ??
                outcome.status.Failure?.ActionError?.output ??
                JSON.stringify(outcome.status.Failure);
              return { ok: false, error: `Transaction failed: ${failureMsg}` };
            }
          }
        }
      }

      // Check transaction outcome
      const txOutcome = outcomeObj.transaction;
      if (txOutcome?.outcome?.status) {
        const status = txOutcome.outcome.status;
        if (typeof status === "object" && "Failure" in status) {
          return { ok: false, error: "Transaction failed on chain" };
        }
      }
    }

    return { ok: true };
  }

  return {
    ok: false,
    error: "Transaction result has no outcomes, error, or rejection status",
  };
}
// ==========================================
