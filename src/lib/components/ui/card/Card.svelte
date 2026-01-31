<script lang="ts">
  export let title: string | null = null;
</script>

<div class="border rounded-lg bg-card text-card-foreground shadow-sm overflow-hidden">
  {#if title}
    <div class="px-4 py-3 border-b">
      <h3 class="text-sm font-medium text-card-foreground">{title}</h3>
    </div>
  {/if}

  <div class="p-4">
    <slot />
  </div>

  <div class="px-4 py-3 border-t bg-card text-right">
    <slot name="footer" />
  </div>
</div>
