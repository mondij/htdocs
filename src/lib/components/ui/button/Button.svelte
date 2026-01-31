<script lang="ts">
  export let variant: 'default' | 'primary' = 'default';
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let href: string | null = null;

  $: base = 'inline-flex items-center px-3 py-2 rounded-md text-sm font-medium';
  $: classes = base + (variant === 'primary'
    ? ' bg-indigo-600 text-white hover:bg-indigo-700'
    : ' bg-input text-card-foreground hover:bg-muted');
</script>

{#if href}
  <a href={href} class={classes} role="button"><slot /></a>
{:else}
  <button class={classes} type={type}><slot /></button>
{/if}
