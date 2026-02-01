<script lang="ts">
import { page } from '$app/stores';
import { goto } from '$app/navigation';

const items = [
  { title: 'Home', href: '/' },
  { title: 'Personal Info', href: '/personal-info' },
  { title: 'Security', href: '/security' },
  { title: 'Data & Privacy', href: '/privacy' },
  { title: 'Payments', href: '/payments' },
];

let path = $page.url.pathname;
$: path = $page.url.pathname; // keep in sync on navigation

function isActive(href: string) {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(href + '/');
}
</script>

<aside class="hidden lg:block w-64 border-r bg-sidebar text-sidebar-foreground">
  <nav class="p-4">
    <ul class="space-y-1">
      {#each items as item}
        <li>
          <a href={item.href}
             on:click={(e) => { e.preventDefault(); goto(item.href); }}
             aria-current={isActive(item.href) ? 'page' : undefined}
             class="block rounded-md px-3 py-2 hover:bg-sidebar-accent text-sidebar-foreground"
             class:bg-sidebar-primary={isActive(item.href)}
             class:text-sidebar-primary-foreground={isActive(item.href)}>
            {item.title}
          </a>
        </li>
      {/each}
    </ul>
  </nav>
</aside>
