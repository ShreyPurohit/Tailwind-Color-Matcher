import chroma from 'chroma-js';
import colors from 'tailwindcss/colors';
import type { TailwindColor } from '../types/color.js';

// Tailwind defines its palette in OKLCH. Colors outside sRGB are clipped to the nearest hex value.
function toTailwindColor(name: string, value: string): TailwindColor {
	return { name, hex: chroma(value).hex().toUpperCase(), className: `bg-${name}` };
}

/**
 * Flattens Tailwind's own color palette into a searchable array
 */
export function flattenTailwindColors(): TailwindColor[] {
	const { black, white } = colors;
	const flatColors = Object.entries({ black, white }).map(([name, value]) =>
		toTailwindColor(name, value)
	);

	// Families are objects of shades; the remaining entries are keywords such as "inherit"
	for (const [family, shades] of Object.entries(colors)) {
		if (typeof shades === 'string') continue;
		for (const [shade, value] of Object.entries(shades)) {
			flatColors.push(toTailwindColor(`${family}-${shade}`, value));
		}
	}

	return flatColors;
}

/**
 * Gets all available Tailwind colors (cached for performance)
 */
let cachedColors: TailwindColor[] | null = null;
export function getTailwindColors(): TailwindColor[] {
	if (!cachedColors) {
		cachedColors = flattenTailwindColors();
		console.log(`Loaded ${cachedColors.length} Tailwind colors`);
	}
	return cachedColors;
}

/**
 * Check if a hex color is an exact match in Tailwind palette
 */
export function findExactTailwindMatch(hex: string): TailwindColor | null {
	const colors = getTailwindColors();
	const normalizedHex = hex.toUpperCase();

	return colors.find((color) => color.hex === normalizedHex) || null;
}
