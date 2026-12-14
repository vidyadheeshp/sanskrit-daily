<script lang="ts">
  import type { ChatTurn } from "../lib/schema";
  import { seededShuffle } from "../lib/shuffle";
  import Rich from "./Rich.svelte";

  let { turns, required, onDone }: { turns: ChatTurn[]; required: number; onDone: () => void } = $props();

  let solved = $state(0);
  let wrong = $state<string[]>([]);
  let why = $state("");

  const turn = $derived(turns[solved]);
  const replies = $derived(turn ? seededShuffle(turn.replies, `chat-${turn.says}`) : []);
  const answered = $derived(turns.slice(0, solved));

  function pick(reply: ChatTurn["replies"][number]) {
    why = reply.why;
    if (!reply.correct) {
      wrong = [...wrong, reply.text];
      return;
    }
    wrong = [];
    solved += 1;
    if (solved === required) onDone();
  }
</script>

<div class="chat">
  {#each answered as past}
    <div class="bubble them"><strong>{past.from}:</strong> <Rich text={past.says} inline /></div>
    <div class="bubble you">
      <strong>You:</strong> <Rich text={past.replies.find((r) => r.correct)?.text ?? ""} inline />
    </div>
  {/each}
  {#if turn}
    <div class="bubble them">
      <strong>{turn.from}:</strong> <Rich text={turn.says} inline />
      <span class="muted">({turn.english})</span>
    </div>
  {/if}
</div>

{#if turn}
  <div class="options" role="group" aria-label="Choose your reply">
    {#each replies as reply (reply.text)}
      <button type="button" class="option chat-opt" class:wrong={wrong.includes(reply.text)} disabled={wrong.includes(reply.text)} onclick={() => pick(reply)}>
        <Rich text={reply.text} inline />
      </button>
    {/each}
  </div>
{/if}

<div aria-live="polite">
  {#if why}<p><Rich text={why} inline /></p>{/if}
</div>
<p class="counter">{Math.min(solved, required)} of {required} replies</p>

<style>
  .chat {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0.8rem 0;
  }
  .bubble {
    max-width: 88%;
    padding: 0.55rem 0.8rem;
    border-radius: 14px;
    border: 1px solid var(--border);
  }
  .them {
    align-self: flex-start;
    background: var(--surface);
  }
  .you {
    align-self: flex-end;
    background: var(--accent-soft);
  }
</style>
