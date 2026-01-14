<script lang="ts">
  import { ref_get_return_function } from "../../ts/ref/ref_functions";
  // ===========================================
  let { pool_id, token_account_ids } = $props();
  let token_in: string;
  let amount_in: string = "100";
  let token_out: string;
  // let min_amount_out: string;
  token_in = token_account_ids?.[0];
  token_out = token_account_ids?.[1];
  // ===========================================
  async function get_return() {
    const return_results =  await ref_get_return_function(
      pool_id,
      token_in,
      amount_in,
      token_out,
    );
    console.log("================================")
    console.log("=========== get_return =========")
    console.log("pool_id", pool_id)
    console.log("token_in", token_in)
    console.log("amount_in", amount_in)
    console.log("token_out", token_out)
    console.log(return_results)
    console.log("================================")
  }
  get_return()
</script>

<!--  -->
<!--  -->

<!-- COMPONENT_SWAP_SWAP -->
<div>
  <p></p>
  SWAP COMPONENT COMING SOON!
  <p></p>
</div>

<!--  -->
<!--  -->
