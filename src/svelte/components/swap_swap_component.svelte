<script lang="ts">
  import { ref_get_return_function } from "../../ts/ref/ref_functions";
  // ===========================================
  let { pool_id, token_account_ids } = $props();
  let token_in: string = $derived(token_account_ids?.[1]);
  let amount_in: string = "100";
  let token_out: string = $derived(token_account_ids?.[0]);
  // ===========================================
  console.log("=========== details =========")
  console.log("pool_id", pool_id)
  console.log("token_in", token_in)
  console.log("amount_in", amount_in)
  console.log("token_out", token_out)
  // ===========================================
  async function get_return() {
    console.log("=========== get_return =========")
    console.log("pool_id", pool_id)
    console.log("token_in", token_in)
    console.log("amount_in", amount_in)
    console.log("token_out", token_out)
    console.log("================================")
    const return_results =  await ref_get_return_function(
      pool_id,
      token_in,
      amount_in,
      token_out,
    );
    console.log("================================")
    console.log("swap component get return resilts",return_results)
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
