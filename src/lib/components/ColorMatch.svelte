<script lang="ts">
	import type { ColorMatchProps } from '#lib/types/color.ts';
	import { Check, Copy, ExternalLink } from 'lucide-svelte';

	let { originalColor, opacity, match }: ColorMatchProps = $props();

	// Full class names, so each one can be copied with a single click
	const classNames = $derived(
		['bg', 'text', 'border'].map(
			(utility) => `${utility}-${match.color.name}${opacity === undefined ? '' : `/${opacity}`}`
		)
	);

	let copiedText = $state<string | null>(null);
	let copyFailed = $state(false);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyToClipboard(text: string) {
		clearTimeout(resetTimer);
		try {
			await navigator.clipboard.writeText(text);
			copiedText = text;
			copyFailed = false;
			resetTimer = setTimeout(() => (copiedText = null), 2000);
		} catch {
			copiedText = null;
			copyFailed = true;
		}
	}

	function getSimilarityColor(similarity: number): string {
		if (similarity >= 90) return 'text-green-800 bg-green-100 border-green-200';
		if (similarity >= 75) return 'text-blue-800 bg-blue-100 border-blue-200';
		if (similarity >= 60) return 'text-yellow-800 bg-yellow-100 border-yellow-200';
		return 'text-orange-800 bg-orange-100 border-orange-200';
	}

	function getSimilarityLabel(similarity: number): string {
		if (similarity === 100) return 'Exact Match';
		if (similarity >= 90) return 'Excellent Match';
		if (similarity >= 75) return 'Good Match';
		if (similarity >= 60) return 'Fair Match';
		return 'Approximate Match';
	}
</script>

{#snippet copyIcon(text: string)}
	{#if copiedText === text}
		<Check class="h-4 w-4 flex-shrink-0 text-green-700" aria-hidden="true" />
	{:else}
		<Copy class="h-4 w-4 flex-shrink-0 text-gray-600" aria-hidden="true" />
	{/if}
{/snippet}

{#snippet swatch(title: string, hex: string)}
	<div class="min-w-0 space-y-2 sm:space-y-3">
		<h4 class="text-sm font-medium text-gray-700 sm:text-base">{title}</h4>
		<div
			class="h-20 w-full rounded-lg border-2 border-gray-200 shadow-inner sm:h-24"
			style="background-color: {hex}"
		></div>
		<button
			type="button"
			onclick={() => copyToClipboard(hex)}
			aria-label="Copy {hex}"
			class="flex w-full items-center justify-between rounded-lg bg-gray-50 px-3 py-3 font-mono text-sm text-gray-700 transition-colors hover:bg-gray-100 sm:py-2"
			translate="no"
		>
			{hex}
			{@render copyIcon(hex)}
		</button>
	</div>
{/snippet}

<div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
	<p class="text-sm text-gray-600">Tailwind color</p>
	<div class="mt-1 mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
		<div class="flex items-center gap-1">
			<h3 class="text-2xl font-bold text-gray-900" translate="no">{match.color.name}</h3>
			<button
				type="button"
				onclick={() => copyToClipboard(match.color.name)}
				aria-label="Copy {match.color.name}"
				class="rounded-lg p-3 transition-colors hover:bg-gray-100 sm:p-2"
			>
				{@render copyIcon(match.color.name)}
			</button>
		</div>
		<span
			class={[
				'rounded-full border px-3 py-1 text-xs font-medium',
				getSimilarityColor(match.similarity)
			]}
		>
			{getSimilarityLabel(match.similarity)} ({match.similarity.toFixed(1)}%)
		</span>
	</div>

	<div class="grid gap-2 sm:grid-cols-3" role="group" aria-label="Copy a class name">
		{#each classNames as className (className)}
			<button
				type="button"
				onclick={() => copyToClipboard(className)}
				aria-label="Copy {className}"
				class="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-3 font-mono text-sm font-semibold text-gray-900 transition-colors hover:border-gray-400 hover:bg-gray-50"
				translate="no"
			>
				<span class="truncate">{className}</span>
				{@render copyIcon(className)}
			</button>
		{/each}
	</div>

	<!-- Stays in the page so screen readers announce changes to it -->
	<p role="status" class={copyFailed ? 'mt-2 text-sm text-red-700' : 'sr-only'}>
		{#if copyFailed}
			Your browser blocked copying. Allow clipboard access for this site, then try again.
		{:else if copiedText}
			Copied {copiedText}
		{/if}
	</p>

	{#if opacity !== undefined}
		<p class="mt-3 text-sm text-gray-600">
			Your color's {opacity}% opacity is included in the classes. Colors are compared without it.
		</p>
	{/if}

	{#if match.color.minVersion}
		<p class="mt-3 text-sm text-gray-600">
			Needs Tailwind CSS {match.color.minVersion} or later
		</p>
	{/if}

	<div class="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6">
		{@render swatch('Your Color', originalColor)}
		{@render swatch('Tailwind Match', match.color.hex)}
	</div>

	<div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600 sm:mt-6">
		<p>Color distance (CIEDE2000): {match.distance.toFixed(2)}. Lower is closer.</p>
		<a
			href="https://tailwindcss.com/docs/colors"
			target="_blank"
			rel="noopener noreferrer"
			class="flex items-center gap-1 underline transition-colors hover:text-gray-900"
		>
			Tailwind color docs
			<ExternalLink class="h-3 w-3" aria-hidden="true" />
		</a>
	</div>
</div>
