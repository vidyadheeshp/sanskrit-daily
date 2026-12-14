<script lang="ts">
  import type { Riddle } from "../lib/schema";
  import { seededShuffle } from "../lib/shuffle";
  import Rich from "./Rich.svelte";

  let { riddles, required, onDone }: { riddles: Riddle[]; required: number; onDone: () => void } = $props();

  let index = $state(0);
  let shown = $state(1);
  let wrong = $state<string[]>([]);
  let right = $state(false);
  let solved = $state(0);

  const riddle = $derived(riddles[index]);
  const options = $derived(seededShuffle(riddle.options, `riddle-${riddle.answer}`));

  function pick(option: string) {
    if (option !== riddle.answer) {
      wrong = [...wrong, option];
      // A wrong guess earns the next clue for free.
      shown = Math.min(shown + 1, riddle.clues.length);
      return;
    }
    right = true;
    solved += 1;
    if (solved === required) onDone();
  }

  function next() {
    index += 1;
    shown = 1;
    wrong = [];
    right = false;
  }
</script>

<div class="card">
  <p class="muted" style="margin-bottom: 0.3rem">Riddle {index + 1} of {riddles.length}. What am I?</p>
  <ul aria-live="polite">
    {#each riddle.clues.slice(0, shown) as clue}<li><Rich text={clue} inline /></li>{/each}
  </ul>
  {#if !right && shown < riddle.clues.length}
    <button type="button" class="btn btn-quiet" onclick={() => (shown += 1)}>Another clue</button>
  {/if}
</div>

<div class="options" role="group" aria-label="Choose your answer">
  {#each options as option (option)}
    <button
      type="button"
      class="option riddle-opt"
      class:wrong={wrong.includes(option)}
      class:right={right && option === riddle.answer}
      disabled={right || wrong.includes(option)}
      onclick={() => pick(option)}
    >
      <Rich text={option} inline />
    </button>
  {/each}
</div>

<div aria-live="polite">
  {#if right}
    <div class="feedback good"><strong>Solved!</strong> <Rich text={riddle.why} inline /></div>
    {#if index < riddles.length - 1}
      <button type="button" class="btn riddle-next" onclick={next}>Next riddle</button>
    {/if}
  {:else if wrong.length}
    <p>Not that one. Read the clues again.</p>
  {/if}
</div>
