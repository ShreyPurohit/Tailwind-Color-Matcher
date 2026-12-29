<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import ColorInput from '#lib/components/ColorInput.svelte';
	import ColorMatch from '#lib/components/ColorMatch.svelte';
	import EmptyState from '#lib/components/main/EmptyState.svelte';
	import Footer from '#lib/components/main/Footer.svelte';
	import MultipleMatches from '#lib/components/MultipleMatches.svelte';
	import Seo from '#lib/components/Seo.svelte';

	import { BookOpen, GitGraph, Palette, Share2 } from 'lucide-svelte';

	import type { ColorMatch as ColorMatchType } from '#lib/types/color.ts';
	import type { PageData } from './$types';

	import { findMultipleMatches } from '#lib/utils/colorMatching.ts';
	import { parseColor } from '#lib/utils/colorParsing.ts';
	import { exampleColors } from '#lib/utils/constants.ts';

	let { data }: { data: PageData } = $props();

	// Step 1: Declare reactive state variables
	// Only the first value matters: after that, the input drives the URL
	// svelte-ignore state_referenced_locally
	let inputValue = $state(data.initialColor || '');

	// Step 2: Derived reactive values

	const parsedColor = $derived(parseColor(inputValue));
	const validatedColor = $derived(parsedColor?.hex ?? null);
	// Keeps transparency, so shared links give the same classes
	const linkValue = $derived(parsedColor?.linkValue ?? null);

	// Derived rather than set in an effect, so the server renders matches for shared links
	const matches = $derived(validatedColor ? findMultipleMatches(validatedColor, 8) : []);

	// Clicking an alternative overrides this until the color changes
	let selectedMatch = $derived<ColorMatchType | null>(matches[0] ?? null);

	// isValidInput flag
	const isValidInput = $derived(validatedColor !== null);

	// inputError message
	const inputError = $derived(
		inputValue.trim() && !isValidInput
			? 'No color found. Try #FF5733, rgb(255 87 51) or bg-[#FF5733]'
			: undefined
	);

	// Dynamic background style based on validated color
	const backgroundStyle = $derived(() => {
		if (validatedColor) {
			return `background: linear-gradient(135deg, ${validatedColor}15, ${validatedColor}25, ${validatedColor}10), linear-gradient(to bottom right, #ffffff, #f8fafc);`;
		}
		return '';
	});

	// Update URL when color changes for better SEO and sharing
	$effect(() => {
		if (linkValue && linkValue !== data.initialColor) {
			const { searchParams } = new URL(data.url);
			searchParams.set('color', linkValue);
			goto(resolve(`/?${searchParams}`), {
				replace: true,
				reset: false
			});
		}
	});

	// Select a color match when user clicks one
	function handleSelectMatch(match: ColorMatchType) {
		selectedMatch = match;
	}

	// Set input value from an example color
	function handleExampleColor(color: string) {
		inputValue = color;
	}

	let shareStatus = $state('');

	async function shareColor() {
		if (!linkValue) return;

		const url = new URL(data.url);
		url.searchParams.set('color', linkValue);
		const shareUrl = url.toString();

		shareStatus = '';
		try {
			if (navigator.share) {
				await navigator.share({
					title: `Tailwind Color Match for ${validatedColor}`,
					text: `Check out this Tailwind CSS color match for ${validatedColor}`,
					url: shareUrl
				});
			} else {
				await navigator.clipboard.writeText(shareUrl);
				shareStatus = 'Link copied';
			}
		} catch (error) {
			// Closing the share menu is not a failure
			if (error instanceof DOMException && error.name === 'AbortError') return;
			shareStatus = 'Sharing failed. Copy the address from your browser instead.';
		}
	}
</script>

{#if validatedColor && selectedMatch}
	<Seo
		title={`Tailwind Color Matcher | ${validatedColor} → ${selectedMatch.color.name}`}
		description={`Convert ${validatedColor} to Tailwind CSS color ${selectedMatch.color.name} (${selectedMatch.color.hex}). ${selectedMatch.similarity.toFixed(1)}% similarity match with class name ${selectedMatch.color.className}.`}
		path="/"
		sharePath={`/?color=${encodeURIComponent(linkValue ?? validatedColor)}`}
	/>
{:else}
	<Seo
		title="Tailwind Color Matcher | Convert HEX to Tailwind CSS Colors"
		description="Find the closest Tailwind CSS color to any hex, RGB, HSL or OKLCH color. Free online tool with similarity percentages and class names, for developers and designers."
		path="/"
	/>
{/if}

<div
	class={[
		'min-h-screen',
		!validatedColor && 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
	]}
	style={backgroundStyle()}
>
	<!-- Announces new results while focus stays in the input -->
	<p role="status" class="sr-only">
		{#if validatedColor && matches[0]}
			Closest match for {validatedColor}: {matches[0].color.name}
		{/if}
	</p>

	<!-- Skip to main content for accessibility -->
	<a
		href="#main-content"
		class="sr-only rounded-lg bg-blue-600 px-4 py-2 text-white
           shadow-lg transition focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50
           focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none"
	>
		Skip to main content
	</a>

	<div class="container mx-auto max-w-4xl px-4 py-5 sm:py-8">
		<!-- Header with enhanced SEO -->
		<header class="mb-5 text-center sm:mb-8">
			<div class="mb-3 flex items-center justify-center gap-3 sm:mb-4">
				<div
					class="flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-2 sm:p-3"
				>
					<Palette class="h-6 w-6 text-white sm:h-8 sm:w-8" aria-hidden="true" />
				</div>
				<h1 class="text-xl font-bold text-gray-900 sm:text-3xl">Tailwind Color Matcher</h1>
			</div>
			<p class="mx-auto mb-3 max-w-2xl text-sm text-balance text-gray-600 sm:mb-6 sm:text-lg">
				Find the closest <strong>Tailwind CSS color</strong> to any hex, RGB, HSL or OKLCH color, then
				copy the class you need.
			</p>

			<!-- Action buttons for better engagement -->
			<div class="flex items-center justify-center gap-1 text-sm sm:gap-6">
				<a
					href="https://github.com/ShreyPurohit/Tailwind-Color-Matcher"
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-2 rounded px-3 py-2.5 text-gray-600 transition-colors hover:text-gray-900 sm:py-1.5"
				>
					<GitGraph class="h-4 w-4" aria-hidden="true" />
					<span><span class="hidden sm:inline">View on</span> GitHub</span>
				</a>
				<a
					href="https://tailwindcss.com/docs/colors"
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-2 rounded px-3 py-2.5 text-gray-600 transition-colors hover:text-gray-900 sm:py-1.5"
				>
					<BookOpen class="h-4 w-4" aria-hidden="true" />
					<span><span class="hidden sm:inline">Tailwind</span> Docs</span>
				</a>
				{#if validatedColor}
					<button
						type="button"
						onclick={shareColor}
						class="flex items-center gap-2 rounded px-3 py-2.5 text-gray-600 transition-colors hover:text-gray-900 sm:py-1.5"
					>
						<Share2 class="h-4 w-4" aria-hidden="true" />
						<span>Share <span class="hidden sm:inline">Color</span></span>
					</button>
				{/if}
			</div>
			<p role="status" class="mt-2 text-sm text-gray-700">{shareStatus}</p>
		</header>

		<!-- Main content with semantic HTML -->
		<main id="main-content" tabindex="-1" class="outline-none">
			<!-- Input Section -->
			<section
				class="mb-6 rounded-xl border border-gray-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:p-6"
				aria-labelledby="input-section"
			>
				<h2 id="input-section" class="sr-only">Color Input Section</h2>
				<ColorInput bind:value={inputValue} {isValidInput} {inputError} />

				<!-- Example Colors -->
				<div class="mt-4 sm:mt-6">
					<h3 class="mb-2 text-sm font-medium text-gray-700 sm:mb-3">Example Colors</h3>
					<div
						class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6"
						role="group"
						aria-label="Example colors"
					>
						{#each exampleColors as color (color)}
							<button
								type="button"
								onclick={() => handleExampleColor(color)}
								class="group flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50/90 px-3 py-3 backdrop-blur-sm transition-colors duration-200 hover:bg-gray-100/90 sm:py-2"
								aria-label={`Try example color ${color}`}
							>
								<div
									class="h-4 w-4 rounded border border-gray-300"
									style="background-color: {color};"
									aria-hidden="true"
								></div>
								<span class="font-mono text-sm text-gray-600 group-hover:text-gray-900">
									{color}
								</span>
							</button>
						{/each}
					</div>
				</div>
			</section>

			<!-- Results Section -->
			{#if validatedColor}
				<section class="space-y-4 sm:space-y-6" aria-labelledby="results-section">
					<h2 id="results-section" class="sr-only">Color Match Results</h2>
					{#if selectedMatch}
						<ColorMatch
							originalColor={validatedColor}
							opacity={parsedColor?.opacity}
							match={selectedMatch}
						/>
						<MultipleMatches
							{matches}
							onSelectMatch={(match) => handleSelectMatch(match)}
							{selectedMatch}
						/>
					{/if}
				</section>
			{/if}

			<!-- Empty State -->
			{#if !inputValue.trim()}
				<EmptyState />
			{/if}
		</main>

		<!-- Enhanced Footer with more SEO content -->
		<Footer />
	</div>
</div>
