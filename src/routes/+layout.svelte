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

{@render children?.()}
