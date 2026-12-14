<script lang="ts">
  import { seededShuffle } from "../lib/shuffle";
  import Rich from "./Rich.svelte";

  let { pairs, required, onDone }: { pairs: [string, string][]; required: number; onDone: () => void } = $props();

  const cards = $derived(
    seededShuffle(
      pairs.flatMap((p, pair) => p.map((text, side) => ({ key: `${pair}-${side}`, pair, text }))),
      `memory-${pairs[0]?.[1]}`,
    ),
  );

  /** Keys of the cards face up and not yet matched. No timer: a wrong pair stays up until the next tap. */
  let open = $state<string[]>([]);
  let matched = $state<number[]>([]);
  let last = $state("");

  function flip(card: { key: string; pair: number }) {
    if (matched.includes(card.pair) || open.includes(card.key)) return;
    if (open.length >= 2) open = [];
    open = [...open, card.key];
    if (open.length < 2) {
      last = "";
      return;
    }
    if (open.every((k) => k.startsWith(`${card.pair}-`))) {
      matched = [...matched, card.pair];
      open = [];
      last = "A pair!";
      if (matched.length === required) onDone();
    } else {
      last = "Not a pair. Remember where they are.";
    }
  }
</script>

<div class="grid">
  {#each cards as card, i (card.key)}
    {@const up = matched.includes(card.pair) || open.includes(card.key)}
    <button
      type="button"
      class="mem-card"
      class:up
      class:done={matched.includes(card.pair)}
      data-pair={card.pair}
      aria-label={up ? undefined : `Hidden card ${i + 1}`}
      onclick={() => flip(card)}
    >
      {#if up}<Rich text={card.text} inline />{:else}<span aria-hidden="true">🪔</span>{/if}
    </button>
  {/each}
</div>

<p aria-live="polite">{last}</p>
<p class="counter">{matched.length} of {pairs.length} pairs found</p>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 0.55rem;
    margin: 0.8rem 0;
  }
  .mem-card {
    font: inherit;
    min-height: 84px;
    padding: 0.4rem;
    border-radius: 10px;
    border: 2px solid var(--border);
    background: var(--accent-soft);
    color: var(--text);
    cursor: pointer;
  }
  .mem-card.up {
    background: var(--surface);
  }
  .mem-card.done {
    border-color: var(--ok);
    background: var(--ok-soft);
    cursor: default;
  }
</style>
