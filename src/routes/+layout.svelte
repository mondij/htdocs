<script>
import "../app.css";
import favicon from '$lib/assets/favicon.svg';
import Header from '$lib/components/layout/Header.svelte';
import Sidebar from '$lib/components/layout/Sidebar.svelte';
import Toast from '$lib/components/ui/toast/Toast.svelte';
import Skeleton from '$lib/components/ui/Skeleton.svelte';
import { onMount } from 'svelte';

let showSkeleton = true;
onMount(() => {
  // show skeleton briefly to avoid initial flash when SSR is off
  const t = setTimeout(() => (showSkeleton = false), 200);
  return () => clearTimeout(t);
});

</script>

<svelte:head>
	<link rel="icon" href="{favicon}" />
</svelte:head>

<div class="min-h-screen bg-background text-foreground">
	<Header />

	{#if showSkeleton}
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex">
			<div class="w-64 pr-4 hidden lg:block">
				<Skeleton className="h-12 mb-3" />
				<Skeleton className="h-6 mb-2" />
				<Skeleton className="h-6 mb-2" />
				<Skeleton className="h-6 mb-2" />
			</div>
			<div class="flex-1 py-8 px-4 sm:px-6 lg:px-8">
				<Skeleton className="h-8 mb-4" />
				<Skeleton className="h-64" />
			</div>
		</div>
	{:else}
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex">
			<Sidebar />
			<main class="flex-1 py-8 px-4 sm:px-6 lg:px-8">
				<slot />
			</main>
		</div>
	{/if}

	<Toast />
</div>
