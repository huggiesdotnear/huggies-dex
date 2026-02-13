<script lang="ts">
  import type { TRADE_SWAP } from "../ts/types/stream_trade_swap"
      const WS_URL = "wss://ws-events-v3.intear.tech/events/trade_swap";
      let socket: WebSocket | null = null;
      let messages: TRADE_SWAP[] = [];
      let isConnected = false;
      // ===================
      function connect() {
        // Avoid double-connect
        if (socket && isConnected) return;
        socket = new WebSocket(WS_URL);
    
        socket.onopen = () => {
          socket?.send(JSON.stringify({ And: [] }));
          console.log("WebSocket connected");
          isConnected = true;
        };
    
        socket.onmessage = (event) => {
          console.log("=====================");
          console.log(event.data);
          console.log("=====================");
          messages = [...messages, Object(event.data)];
        };
    
        socket.onerror = (event) => {
          console.error("WebSocket error:", event);
        };
    
        socket.onclose = () => {
          console.log("WebSocket disconnected");
          isConnected = false;
          socket = null;
        };
      }
    
      function disconnect() {
        if (socket) {
          socket.close();
          // onclose handler will set flags
        }
      }
    
      // Optional: clean up when component is destroyed
      import { onDestroy } from "svelte";
      onDestroy(() => {
        if (socket && isConnected) {
          socket.close();
        }
      });
</script>

<!-- =========================================== -->
<!-- =========================================== -->

<!-- STREAM PAGE -->
<!-- STREAM_PAGE -->
<section>
  <h1>STREAM TRADES</h1>
  
  <button on:click={connect} disabled={isConnected}>
    {isConnected ? "Connected" : "Start Stream"}
  </button>
  
  <button on:click={disconnect} disabled={!isConnected}>
    Stop Stream
  </button>
  
  <div class="messages">
    {#if messages.length === 0}
      <div>No messages yet.</div>
    {:else}
      {#each messages as msg, i}
        <div>{i + 1}: {msg}</div>
      {/each}
    {/if}
  </div>
  
</section>

<!-- =========================================== -->
<!-- =========================================== -->

<style>
  .messages {
    border: 1px solid #ccc;
    padding: 0.5rem;
    max-height: 200px;
    overflow-y: auto;
    font-family: monospace;
    font-size: 0.9rem;
  }
</style>