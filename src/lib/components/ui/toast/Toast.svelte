<script lang="ts">
  import { toastStore, type Toast } from '$lib/stores/toast';
  import { fly, fade } from 'svelte/transition';
  let toasts: Toast[] = [];
  const unsub = toastStore.subscribe(v => toasts = v);
  // cleanup when component unmounts
  import { onDestroy } from 'svelte';
  onDestroy(() => unsub());
</script>

<div class="fixed right-6 bottom-6 space-y-2 z-50">
  {#each toasts as t (t.id)}
    <div in:fly={{ y: 8, duration: 160 }} out:fade class={`px-4 py-2 rounded shadow ${t.type === 'success' ? 'bg-green-600 text-white' : t.type === 'error' ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'}`}>
      <div class="font-medium">{t.title}</div>
      {#if t.description}
        <div class="text-xs opacity-80">{t.description}</div>
      {/if}
    </div>
  {/each}
</div>
