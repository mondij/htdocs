<script lang="ts">
  export let id: string | undefined;
  export let type: string = 'text';
  export let value: string = '';
  export let placeholder: string = '';
  export let ariaLabel: string | undefined = undefined;
  export let name: string | undefined = undefined;
  export let onInput: ((e: Event) => void) | undefined = undefined;
</script>

<input
  id={id}
  name={name}
  class="block w-full rounded-md border px-3 py-2 text-sm bg-input text-card-foreground focus:outline-none focus:ring-2 focus:ring-indigo-500"
  {type}
  bind:value
  placeholder={placeholder}
  aria-label={ariaLabel}
  on:input={onInput}
/>
