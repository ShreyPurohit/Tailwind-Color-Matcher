<script lang="ts">
	import { Palette, Zap, Target, Code, Heart, Github, ExternalLink } from 'lucide-svelte';
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/Seo.svelte';
</script>

<Seo
	title="About Tailwind Color Matcher - How It Works & Features"
	description="Learn how Tailwind Color Matcher works, how it compares colors with the CIEDE2000 formula, and what it is built with."
	path="/about/"
/>

<div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
	<div class="container mx-auto max-w-4xl px-4 py-5 sm:py-8">
		<!-- Header -->
		<header class="mb-6 text-center sm:mb-12">
			<div class="mb-3 flex items-center justify-center gap-3 sm:mb-6">
				<div
					class="flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-2 sm:p-3"
				>
					<Palette class="h-6 w-6 text-white sm:h-8 sm:w-8" aria-hidden="true" />
				</div>
				<h1 class="text-xl font-bold text-gray-900 sm:text-4xl">About Tailwind Color Matcher</h1>
			</div>
			<p class="mx-auto max-w-2xl text-base text-balance text-gray-600 sm:text-xl">
				How the closest Tailwind CSS color is found
			</p>
			<a
				href={resolve('/')}
				class="mt-4 inline-block py-1 text-blue-700 underline hover:text-blue-900"
			>
				Match a color
			</a>
		</header>

		<main class="space-y-4 sm:space-y-12">
			<!-- How It Works -->
			<section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
				<div class="mb-4 flex items-center gap-3 sm:mb-6">
					<Zap class="h-6 w-6 text-blue-500" aria-hidden="true" />
					<h2 class="text-xl font-bold text-gray-900 sm:text-2xl">How It Works</h2>
				</div>

				<div class="grid gap-8 md:grid-cols-2">
					<div>
						<h3 class="mb-3 text-lg font-semibold text-gray-900">Comparing Colors</h3>
						<p class="mb-4 text-gray-600">
							Colors are compared with <strong>CIEDE2000</strong>, a formula designed to follow how
							people see color differences. Comparing raw RGB values can rank colors as close when
							they look quite different.
						</p>
						<ul class="space-y-2 text-sm text-gray-600">
							<li><strong>Distance:</strong> 0 means identical, and lower is closer</li>
							<li><strong>Similarity:</strong> 100 minus the distance, shown as a percentage</li>
							<li><strong>Palette:</strong> the default colors of Tailwind CSS v4</li>
						</ul>
					</div>

					<div>
						<h3 class="mb-3 text-lg font-semibold text-gray-900">Matching Process</h3>
						<ol class="space-y-3 text-sm text-gray-600">
							<li class="flex items-start gap-2">
								<span
									class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600"
									>1</span
								>
								<span>Your color is read from what you enter or paste</span>
							</li>
							<li class="flex items-start gap-2">
								<span
									class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600"
									>2</span
								>
								<span>It is converted to the CIELAB color space</span>
							</li>
							<li class="flex items-start gap-2">
								<span
									class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600"
									>3</span
								>
								<span>Its distance to every Tailwind color is calculated</span>
							</li>
							<li class="flex items-start gap-2">
								<span
									class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-600"
									>4</span
								>
								<span>The eight closest colors are shown, best match first</span>
							</li>
						</ol>
					</div>
				</div>
			</section>

			<!-- Features -->
			<section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
				<div class="mb-4 flex items-center gap-3 sm:mb-6">
					<Target class="h-6 w-6 text-green-500" aria-hidden="true" />
					<h2 class="text-xl font-bold text-gray-900 sm:text-2xl">Key Features</h2>
				</div>

				<div class="grid gap-2 sm:gap-6 md:grid-cols-3">
					<div class="p-4 text-center">
						<div
							class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100"
						>
							<Palette class="h-6 w-6 text-blue-600" aria-hidden="true" />
						</div>
						<h3 class="mb-2 font-semibold text-gray-900">Matches That Look Right</h3>
						<p class="text-sm text-gray-600">
							Ranked by how different the colors look, not by how different their codes are
						</p>
					</div>

					<div class="p-4 text-center">
						<div
							class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100"
						>
							<Zap class="h-6 w-6 text-green-600" aria-hidden="true" />
						</div>
						<h3 class="mb-2 font-semibold text-gray-900">Instant Results</h3>
						<p class="text-sm text-gray-600">
							Matches update as you type, with other close colors to choose from
						</p>
					</div>

					<div class="p-4 text-center">
						<div
							class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100"
						>
							<Code class="h-6 w-6 text-purple-600" aria-hidden="true" />
						</div>
						<h3 class="mb-2 font-semibold text-gray-900">Developer Friendly</h3>
						<p class="text-sm text-gray-600">
							Copy background, text and border classes, or share a link to a color
						</p>
					</div>
				</div>
			</section>

			<!-- Technology Stack -->
			<section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
				<div class="mb-4 flex items-center gap-3 sm:mb-6">
					<Code class="h-6 w-6 text-purple-500" aria-hidden="true" />
					<h2 class="text-xl font-bold text-gray-900 sm:text-2xl">Technology Stack</h2>
				</div>

				<div class="grid gap-8 md:grid-cols-2">
					<div>
						<h3 class="mb-4 text-lg font-semibold text-gray-900">Frontend</h3>
						<ul class="space-y-2 text-gray-600">
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-orange-500"></span>
								<span><strong>SvelteKit:</strong> Web framework with server rendering</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500"></span>
								<span><strong>TypeScript:</strong> Type-safe development</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-500"></span>
								<span><strong>Tailwind CSS:</strong> Utility-first styling</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-green-500"></span>
								<span><strong>Vite:</strong> Fast build tooling</span>
							</li>
						</ul>
					</div>

					<div>
						<h3 class="mb-4 text-lg font-semibold text-gray-900">Libraries & Tools</h3>
						<ul class="space-y-2 text-gray-600">
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-red-500"></span>
								<span><strong>Chroma.js:</strong> Color conversion and distance</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-yellow-500"></span>
								<span><strong>Lucide Icons:</strong> Beautiful, consistent icons</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500"></span>
								<span><strong>Vitest:</strong> Fast unit testing</span>
							</li>
							<li class="flex items-start gap-2">
								<span class="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-pink-500"></span>
								<span><strong>Vercel:</strong> Deployment and hosting</span>
							</li>
						</ul>
					</div>
				</div>
			</section>

			<!-- Open Source -->
			<section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
				<div class="mb-4 flex items-center gap-3 sm:mb-6">
					<Heart class="h-6 w-6 text-red-500" aria-hidden="true" />
					<h2 class="text-xl font-bold text-gray-900 sm:text-2xl">Open Source</h2>
				</div>

				<div class="text-center">
					<p class="mx-auto mb-6 max-w-2xl text-gray-600">
						Tailwind Color Matcher is open source and available on GitHub. Contributions, bug
						reports, and feature requests are welcome!
					</p>

					<div class="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
						<a
							href="https://github.com/ShreyPurohit/Tailwind-Color-Matcher"
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-white transition-colors hover:bg-gray-800"
						>
							<Github class="h-5 w-5" aria-hidden="true" />
							View on GitHub
						</a>

						<a
							href="https://github.com/ShreyPurohit/Tailwind-Color-Matcher/issues"
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 transition-colors hover:bg-gray-50"
						>
							<ExternalLink class="h-5 w-5" aria-hidden="true" />
							Report Issues
						</a>
					</div>
				</div>
			</section>

			<!-- Creator -->
			<section class="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
				<div class="text-center">
					<h2 class="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">Created by Shrey Purohit</h2>
					<p class="mx-auto mb-6 max-w-2xl text-gray-600">
						A passionate web developer focused on creating useful tools for the developer community.
						Interested in color science, web performance, and user experience.
					</p>

					<div class="flex items-center justify-center gap-4">
						<a
							href="https://github.com/ShreyPurohit"
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
						>
							<Github class="h-5 w-5" aria-hidden="true" />
							@ShreyPurohit
						</a>
					</div>
				</div>
			</section>
		</main>
	</div>
</div>
