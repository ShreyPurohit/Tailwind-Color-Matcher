<script lang="ts">
	import { CircleAlert } from 'lucide-svelte';
	import { parseColor } from '#lib/utils/colorParsing.ts';

	// Props (bound from parent)
	let {
		value = $bindable(),
		isValidInput,
		inputError
	}: { value: string; isValidInput: boolean; inputError: string | undefined } = $props();

	// The color picker only accepts complete hex colors
	const pickerColor = $derived(parseColor(value)?.hex ?? '#FFFFFF');

	// A pasted color replaces the current value. Anything else pastes normally.
	const handlePaste = (e: ClipboardEvent) => {
		const pastedText = e.clipboardData?.getData('text').trim() ?? '';
		if (!parseColor(pastedText)) return;
		e.preventDefault();
		value = pastedText;
	};

	// Color picker change handler
	const handleColorPickerChange = (e: Event) => {
		const target = e.target as HTMLInputElement;
		value = target.value.toUpperCase();
	};
</script>

<div class="space-y-2">
	<label for="color-input" class="block text-sm font-medium text-gray-700">Color</label>

	<div class="relative">
		<input
			id="color-input"
			type="text"
			bind:value
			class={[
				'w-full rounded-lg border px-4 py-3 pr-14 font-mono text-lg placeholder-gray-500 transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none',
				isValidInput && value && 'border-green-600 text-green-900',
				inputError && value && 'border-red-500 bg-red-50 text-red-900'
			]}
			onpaste={handlePaste}
			placeholder="bg-[#54A0FF]"
			inputmode="text"
			autocomplete="off"
			autocorrect="off"
			autocapitalize="none"
			spellcheck="false"
			aria-invalid={Boolean(inputError)}
			aria-describedby="color-input-error color-input-help"
		/>

		<!-- Color picker button -->
		<div
			class="absolute top-1/2 right-3 h-8 w-8 -translate-y-1/2 overflow-hidden rounded-full border border-gray-500 shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600 has-focus-visible:ring-offset-2"
		>
			<input
				type="color"
				aria-label="Pick a color"
				value={pickerColor}
				oninput={handleColorPickerChange}
				class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
			/>
			<div
				class="pointer-events-none absolute inset-0 rounded-full"
				style="background-color: {pickerColor}"
			></div>
		</div>
	</div>

	<!-- Stays in the page so screen readers announce changes to it -->
	<div id="color-input-error" aria-live="polite">
		{#if inputError}
			<p class="mt-1 flex items-center gap-1 text-sm text-red-700">
				<CircleAlert class="h-4 w-4 flex-shrink-0" aria-hidden="true" />
				{inputError}
			</p>
		{/if}
	</div>

	<p id="color-input-help" class="mt-1 text-xs text-gray-600">
		Hex, RGB, HSL or OKLCH. You can also paste code, such as
		<code class="rounded bg-gray-100 px-1 font-mono whitespace-nowrap">bg-[#FF5733]</code> or
		<code class="rounded bg-gray-100 px-1 font-mono whitespace-nowrap">color: #FF5733;</code>.
	</p>
</div>
