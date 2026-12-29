<script lang="ts">
	import { Palette } from 'lucide-svelte';
	import type { ColorMatch } from '#lib/types/color.ts';

	interface Props {
		matches: ColorMatch[];
		onSelectMatch: (match: ColorMatch) => void;
		selectedMatch?: ColorMatch;
	}

	let { matches, onSelectMatch, selectedMatch }: Props = $props();

	// Early return logic converted to reactive condition
	const shouldShow = $derived(matches.length > 1);
</script>

{#if shouldShow}
	<div class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
		<div class="mb-4 flex items-center gap-3">
			<Palette class="h-5 w-5 text-purple-500" aria-hidden="true" />
			<h3 class="text-lg font-semibold text-gray-900">Closest Matches</h3>
			<span class="text-sm text-gray-600">
				({matches.length} options)
			</span>
		</div>

		<div class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
			{#each matches as match, index (match.color.name)}
				<button
					type="button"
					onclick={() => onSelectMatch(match)}
					aria-pressed={selectedMatch?.color.name === match.color.name}
					class={[
						'rounded-lg border-2 p-2 transition-colors duration-200 sm:p-3',
						selectedMatch?.color.name === match.color.name
							? 'border-blue-600 bg-blue-50'
							: 'border-gray-200 bg-white hover:border-gray-400'
					]}
				>
					<div
						class="mb-2 h-10 w-full rounded-md border border-gray-200 sm:h-12"
						style="background-color: {match.color.hex};"
					></div>
					<p class="truncate text-xs font-medium text-gray-900" translate="no">
						{match.color.name}
					</p>
					<p class="text-xs text-gray-600">
						{match.similarity.toFixed(0)}% match{index === 0 ? ' · Best' : ''}
					</p>
				</button>
			{/each}
		</div>
	</div>
{/if}
