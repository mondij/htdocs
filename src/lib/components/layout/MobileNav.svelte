<script lang="ts">
import { onMount } from 'svelte';
import { page } from '$app/stores';
let open = false;
import { goto } from '$app/navigation';

const items = [
  { title: 'Home', href: '/' },
  { title: 'Personal Info', href: '/personal-info' },
  { title: 'Security', href: '/security' },
  { title: 'Data & Privacy', href: '/privacy' },
  { title: 'Payments', href: '/payments' },
];

// track current path for active state
$: path = $page.url.pathname;

function isActive(href: string) {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(href + '/');
}

function close() {
  open = false;
}

// close on escape
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close();
}

onMount(() => {
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
});
</script>

<!-- hamburger -->
<button aria-label="Open navigation" class="p-2 rounded-md hover:bg-muted" on:click={() => (open = true)}>
  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
</button>

{#if open}
  <!-- backdrop -->
  <div class="fixed inset-0 z-40">
    <button aria-label="Close menu" class="absolute inset-0 bg-black opacity-40" on:click={close}></button>

    <!-- sheet -->
    <div class="absolute inset-y-0 left-0 w-72 bg-card shadow-xl p-4 overflow-auto">
      <div class="flex items-center justify-between mb-4">
        <div class="font-semibold">Menu</div>
        <button aria-label="Close" class="p-1" on:click={close}>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <nav>
        <ul class="space-y-2">
          {#each items as item}
            <li>
              <a href={item.href}
                 on:click={(e) => { e.preventDefault(); close(); goto(item.href); }}
                 aria-current={isActive(item.href) ? 'page' : undefined}
                 class={`block px-3 py-2 rounded-md hover:bg-slate-50 ${isActive(item.href) ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'text-foreground'}`}>
                {item.title}
              </a>
            </li>
          {/each}
        </ul>
      </nav>
    </div>
  </div>
{/if}
