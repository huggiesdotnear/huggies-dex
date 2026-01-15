// this file is to test that the variables are right i wrote for fun.
import { NETWORK_STORAGE_KEY } from "./fastintear/createNearClient";
import { ref_contractId_for_network } from "./ref/ref_const";
import { get_nearClient_accountId } from "./fastintear/accountId";
import {
  ref_get_number_of_pools_function,
  ref_get_deposits_function,
  ref_get_pool_function,
  ref_storage_balance_of_function,
  ref_get_return_function,
} from "./ref/ref_functions";
// import { DEFAULT_POOL_ID } from "./app_consts";
// ===================================
console.log("==========================================================");
console.log("THIS IS TO TEST THE RIGHT STUFF IS BEING USED FOR NETWORK");
console.log(localStorage.getItem(NETWORK_STORAGE_KEY));
ref_contractId_for_network();
console.log(await ref_get_number_of_pools_function());
// console.log(await ref_get_pool_function(5767))
// ==============================
console.log("==========================================================");
async function exampleUsage_of_get_pool() {
  try {
    const pool = await ref_get_pool_function(5767);

    if (!pool) {
      console.log("Pool not found or error occurred.");
      return;
    }

    console.log("Pool data:", pool);
  } catch (error) {
    console.error(
      "Expected or Unexpected error in exampleUsage_of_get_pool!!!",
    );
  }
}
console.log(exampleUsage_of_get_pool());
console.log("==========================================================");
const user_deposts = await ref_get_deposits_function("sleet.near");
console.log("user deposists", user_deposts);
console.log("==========================================================");
// ==============================
// Get all transaction history
// const txHistory = nearClient().localTxHistory();
// console.log(txHistory);
console.log("==========================================================");
const accountId = get_nearClient_accountId()
console.log(accountId)
const storage_balance = await ref_storage_balance_of_function(accountId)
console.log("STORAGE BALANCE:", storage_balance.available, storage_balance.total)
console.log("==========================================================");
console.log("================== test get return on testnet ==================");
let pool_id: number = 2459;
let token_in: string = "wrap.testnet";
let amount_in: string = "100";
let token_out: string = "shit-237.factory.v10.meme-cooking.testnet";
console.log("=========== details =========")
console.log("pool_id", pool_id)
console.log("token_in", token_in)
console.log("amount_in", amount_in)
console.log("token_out", token_out)
const get_return: string = await ref_get_return_function(pool_id, token_in, amount_in, token_out)
console.log("get_return from test file:", get_return)
console.log("==========================================================");
