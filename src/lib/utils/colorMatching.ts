import chroma from 'chroma-js';
import type { ColorMatch } from '../types/color';
import { getTailwindColors } from './tailwindColors';

/**
 * Finds the nearest Tailwind colors to a hex color, closest first.
 * Distance is CIEDE2000, which chroma-js limits to 0-100.
 */
export function findMultipleMatches(userColor: string, count: number): ColorMatch[] {
	return getTailwindColors()
		.map((color) => {
			const distance = chroma.deltaE(userColor, color.hex);
			return { color, distance, similarity: 100 - distance };
		})
		.sort((a, b) => a.distance - b.distance)
		.slice(0, count);
}
