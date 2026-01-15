<script lang="ts">
  import {
    // ft_balance_of_function,
    ft_transfer_call_function,
  } from "../../ts/ft/ft_functions";
  import { ref_withdraw_function } from "../../ts/ref/ref_functions";
  import { ref_contractId_for_network } from "../../ts/ref/ref_const";
  // import { get_nearClient_accountId } from "../../ts/fastintear/accountId";
  import { WRAP_TOKEN_ID } from "../../ts/app_consts";
  // ================================================================
  let token_id = WRAP_TOKEN_ID();
  let amount: string;
  let receiver_id = ref_contractId_for_network();
  let msg = "";
  let gas = "50000000000000";
  
  async function deposit() {
    await ft_transfer_call_function(token_id, msg, amount, receiver_id, gas);
  }
  async function withdraw() {
    await ref_withdraw_function (amount, token_id)
  }
</script>

<!--  -->
<!--  -->

<!-- COMPONENT_RHEA_DEPOSIT_WITHDRAW -->
<from>
  <h4>DEPOSIT/WITHDRAW</h4>
  <p>TOKEN ID:</p>
  <input type="text" bind:value={token_id}/>
  <p>AMOUNT:</p>
  <input type="text" bind:value={amount}/>
  <button type="submit" on:click={deposit}>DEPOSIT</button>
  <button type="submit" on:click={withdraw}>WITHDRAW</button>
</from>

<!--  -->
<!--  -->

<style>
  from {
    text-align: left;
    width: 500px;
    max-width: 90vw;
    background: white;
    color: #474747;
    padding: 20px;
    box-sizing: border-box;
    
  }
  input {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 20px;
      width: 500px;
      max-width: 90vw;
  }
  
  input,
  button {
      box-sizing: border-box;
      width: 100%;
      margin: 0;
      margin-top: 3px;
      margin-bottom: 3px;
      padding: 10px;
      /*border: 1px solid #ccc;*/
      /*font: inherit;*/
  }
</style>
