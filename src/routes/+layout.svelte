<script lang="ts">
	import { dev } from '$app/env';
	import { inject } from '@vercel/analytics';
	import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';
	import '../app.css';

	let { children } = $props();

	// Inject Vercel Analytics in production only
	if (!dev) {
		inject();
		injectSpeedInsights();
	}
</script>

{@render children?.()}
