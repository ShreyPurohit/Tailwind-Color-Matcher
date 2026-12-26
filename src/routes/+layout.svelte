<script lang="ts">
	import { dev } from '$app/environment';
	import { inject } from '@vercel/analytics';
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';
	import '../app.css';

	let { children } = $props();

	// Inject Vercel Analytics in production only
	if (!dev) {
		inject();
		injectSpeedInsights();
	}
</script>

<svelte:head>
	<!-- DNS prefetch for external resources -->
	<link rel="dns-prefetch" href="//fonts.googleapis.com" />
	<link rel="dns-prefetch" href="//fonts.gstatic.com" />
</svelte:head>

{@render children?.()}
