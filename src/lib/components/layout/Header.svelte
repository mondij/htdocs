<script lang="ts">
import MobileNav from './MobileNav.svelte';
import { userStore } from '$lib/stores/user';
import { onMount } from 'svelte';
let open = false;
let menuEl: HTMLElement | null = null;

let isDark = false;
function applyTheme(dark: boolean) {
  const root = document.documentElement;
  if (dark) root.classList.add('dark'); else root.classList.remove('dark');
  isDark = dark;
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

onMount(() => {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') applyTheme(true);
  else if (saved === 'light') applyTheme(false);
  else applyTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

  window.addEventListener('click', handleWindowClick);
  return () => window.removeEventListener('click', handleWindowClick);
});

function handleWindowClick(e: MouseEvent) {
  if (!menuEl) return;
  if (!menuEl.contains(e.target as Node)) open = false;
}

onMount(() => {
  window.addEventListener('click', handleWindowClick);
  return () => window.removeEventListener('click', handleWindowClick);
});
</script>

<header class="bg-white border-b dark:bg-slate-900 dark:border-slate-700">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
    <div class="flex items-center space-x-4">
      <a href="/" class="flex items-center space-x-2 text-slate-900">
        <!-- simple logo -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 text-indigo-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z" opacity=".2" />
          <path d="M12 12l10-5v6l-10 5-10-5V7l10 5z" />
        </svg>
        <span class="font-semibold">Accounts</span>
      </a>
    </div>

    <div class="hidden lg:flex items-center">
      <button class="mr-3 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" aria-pressed={isDark} aria-label="Toggle dark mode" on:click={() => applyTheme(!isDark)}>
        {#if isDark}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
        {:else}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m8.66-11.66l-.7.7M4.04 19.96l-.7-.7M21 12h1M2 12H1m17.66 6.66l-.7-.7M4.04 4.04l-.7.7"/></svg>
        {/if}
      </button>

      <div class="relative" bind:this={menuEl}>
        <button class="flex items-center gap-3 rounded-md px-2 py-1 hover:bg-slate-100" aria-haspopup="true" aria-expanded={open} on:click={() => (open = !open)}>
          <img src={$userStore.avatar} alt={`${$userStore.firstName} ${$userStore.lastName}`} class="w-8 h-8 rounded-full object-cover" />
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </button>

        {#if open}
          <div class="origin-top-right absolute right-0 mt-2 w-64 bg-card border rounded shadow z-50">
            <div class="p-4">
              <div class="font-medium text-card-foreground">{$userStore.firstName} {$userStore.lastName}</div>
              <div class="text-sm text-muted-foreground truncate">{$userStore.email}</div>
            </div>
            <div class="border-t">
              <a href="/" class="block px-4 py-2 hover:bg-card">Profile</a>
              <a href="/" class="block px-4 py-2 hover:bg-card">Settings</a>
              <a href="/" class="block px-4 py-2 text-red-600 hover:bg-card">Sign out</a>
            </div>
          </div>
        {/if}
      </div>
    </div>

    <div class="lg:hidden flex items-center gap-2">
      <button class="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800" aria-pressed={isDark} aria-label="Toggle dark mode" on:click={() => applyTheme(!isDark)}>
        {#if isDark}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
        {:else}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m8.66-11.66l-.7.7M4.04 19.96l-.7-.7M21 12h1M2 12H1m17.66 6.66l-.7-.7M4.04 4.04l-.7.7"/></svg>
        {/if}
      </button>
      <MobileNav />
    </div>
  </div>
</header>
