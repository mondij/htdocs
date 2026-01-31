<script lang="ts">
  export let checked: boolean = false;
  export let onToggle: ((val: boolean) => void) | undefined = undefined;
  export let ariaLabel: string | undefined = undefined;
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked}
  aria-label={ariaLabel}
  class="inline-flex items-center h-6 px-1 rounded-full transition-colors duration-150"
  class:bg-indigo-600={checked}
  class:bg-slate-200={!checked}
  on:click={() => { checked = !checked; onToggle && onToggle(checked); }}
>
  <span class="inline-block w-4 h-4 bg-white rounded-full shadow transform duration-150" style="transform: translateX({checked ? '1rem' : '0rem'})"></span>
</button>
