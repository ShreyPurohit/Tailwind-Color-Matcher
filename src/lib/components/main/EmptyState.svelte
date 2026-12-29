<script>
	import {
		CircleCheck,
		Code,
		Monitor,
		PaletteIcon,
		Share2,
		Sparkles,
		User,
		Hash
	} from 'lucide-svelte';
</script>

<section class="py-8 text-center sm:py-12" aria-labelledby="ready-to-match">
	<div
		class="mx-auto mb-4 hidden h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-indigo-100 shadow-sm sm:flex"
	>
		<Sparkles class="h-8 w-8 text-indigo-400" aria-hidden="true" />
	</div>
	<h2 id="ready-to-match" class="mb-2 text-xl font-bold text-gray-800 sm:text-2xl">
		Ready to Match Colors
	</h2>
	<p class="mx-auto mb-6 max-w-md leading-relaxed text-gray-600 sm:mb-8">
		Enter a color above, or try one of the examples.
	</p>

	<!-- Cards -->
	<div class="mx-auto grid max-w-4xl gap-4 sm:gap-6 md:grid-cols-2">
		<!-- How It Works -->
		<div
			class="rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md sm:p-6"
		>
			<h3 class="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
				<CircleCheck class="h-5 w-5 text-green-500" aria-hidden="true" /> How It Works
			</h3>
			<ul class="space-y-3 text-sm text-gray-600">
				<li class="flex items-start gap-2">
					<Hash class="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" aria-hidden="true" />
					<span
						>Enter a color, or paste a class such as <code
							class="rounded bg-gray-100 px-1 font-mono whitespace-nowrap text-gray-800"
							>bg-[#FF5733]</code
						></span
					>
				</li>
				<li class="flex items-start gap-2">
					<PaletteIcon class="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-500" aria-hidden="true" />
					<span>Get the closest Tailwind CSS color match</span>
				</li>
				<li class="flex items-start gap-2">
					<Share2 class="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" aria-hidden="true" />
					<span>Copy a background, text or border class with one click</span>
				</li>
				<li class="flex items-start gap-2">
					<Sparkles class="mt-0.5 h-4 w-4 flex-shrink-0 text-yellow-400" aria-hidden="true" />
					<span>Explore alternative color options</span>
				</li>
			</ul>
		</div>

		<!-- Perfect For -->
		<div
			class="rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md sm:p-6"
		>
			<h3 class="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
				<User class="h-5 w-5 text-indigo-500" aria-hidden="true" /> Perfect For
			</h3>
			<ul class="space-y-3 text-sm text-gray-600">
				<li class="flex items-start gap-2">
					<Monitor class="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" aria-hidden="true" />
					<span>Replacing hard-coded colors with Tailwind classes</span>
				</li>
				<li class="flex items-start gap-2">
					<User class="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-500" aria-hidden="true" />
					<span>Keeping colors consistent across a project</span>
				</li>
				<li class="flex items-start gap-2">
					<Code class="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600" aria-hidden="true" />
					<span>Converting design mockups to code</span>
				</li>
			</ul>
		</div>
	</div>
</section>
