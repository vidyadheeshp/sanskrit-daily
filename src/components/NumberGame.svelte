<script lang="ts">
  import { app } from "../lib/store.svelte";
  import { seededShuffle } from "../lib/shuffle";

  let { required, onDone }: { required: number; onDone: () => void } = $props();

  // [value, Devanagari digit, Devanagari word, IAST word]
  const numbers: [number, string, string, string][] = [
    [1, "१", "एकम्", "ekam"],
    [2, "२", "द्वे", "dve"],
    [3, "३", "त्रीणि", "trīṇi"],
    [4, "४", "चत्वारि", "catvāri"],
    [5, "५", "पञ्च", "pañca"],
    [6, "६", "षट्", "ṣaṭ"],
    [7, "७", "सप्त", "sapta"],
    [8, "८", "अष्ट", "aṣṭa"],
    [9, "९", "नव", "nava"],
    [10, "१०", "दश", "daśa"],
  ];

  const things = ["🥭", "🪷", "📘", "⭐", "🍌"];
  /** The order the numbers are asked in; it repeats if the learner keeps playing. */
  const order = [3, 7, 1, 10, 5, 2, 8, 4, 9, 6];

  let solved = $state(0);
  let wrong = $state<number[]>([]);
  let last = $state("");

  const target = $derived(order[solved % order.length]);
  /** Rounds alternate between counting pictures and reading a Devanagari digit. */
  const counting = $derived(solved % 2 === 0);
  const thing = $derived(things[solved % things.length]);
  const choices = $derived.by(() => {
    const others = seededShuffle(
      numbers.filter((n) => n[0] !== target),
      `others-${solved}`,
    ).slice(0, 3);
    return seededShuffle([numbers[target - 1], ...others], `choices-${solved}`);
  });

  function pick(value: number) {
    if (value !== target) {
      if (!wrong.includes(value)) wrong = [...wrong, value];
      last = "Not that one. Try again.";
      return;
    }
    const [, digit, dev, iast] = numbers[value - 1];
    last = `Yes: ${digit} is ${dev} (${iast}).`;
    wrong = [];
    solved += 1;
    if (solved === required) onDone();
  }
</script>

<div class="card" style="text-align: center">
  {#if counting}
    <p class="muted" style="margin-bottom: 0.3rem">How many? Count them.</p>
    <p style="font-size: 1.8rem; margin: 0" role="img" aria-label={`${target} pictures`}>
      {thing.repeat(target)}
    </p>
  {:else}
    <p class="muted" style="margin-bottom: 0.3rem">Which word matches this number?</p>
    <p class="dev" lang="sa" style="font-size: 2.4rem; margin: 0">{numbers[target - 1][1]}</p>
  {/if}
</div>

<div class="picker" role="group" aria-label="Choose the Sanskrit number">
  {#each choices as [value, , dev, iast] (value)}
    <button type="button" class="place-btn num-opt" style="width: auto" disabled={wrong.includes(value)} onclick={() => pick(value)}>
      {#if app.script !== "iast"}<span class="dev" lang="sa">{dev}</span>{/if}
      {#if app.script !== "dev"}<span class="iast" lang="sa-Latn">{iast}</span>{/if}
    </button>
  {/each}
</div>

<p aria-live="polite">{last}</p>
<p class="counter">{Math.min(solved, required)} of {required} solved</p>
