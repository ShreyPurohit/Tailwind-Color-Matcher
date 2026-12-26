import colors from 'tailwindcss/colors';
import { describe, expect, it } from 'vitest';
import { findMultipleMatches } from './colorMatching';
import { getTailwindColors } from './tailwindColors';

const names = (hex: string, count = 8) =>
	findMultipleMatches(hex, count).map((match) => match.color.name);

describe('findMultipleMatches', () => {
	it('finds every palette color at distance 0', () => {
		for (const color of getTailwindColors()) {
			const [best] = findMultipleMatches(color.hex, 1);
			expect(best.color.hex, color.name).toBe(color.hex);
			expect(best.distance, color.name).toBe(0);
		}
	});

	it('covers every Tailwind color family', () => {
		const families = Object.entries(colors).filter(([, shades]) => typeof shades === 'object');
		const expected = families.flatMap(([family, shades]) =>
			Object.keys(shades).map((shade) => `${family}-${shade}`)
		);

		expect(expected).toEqual(expect.arrayContaining(['neutral-500', 'stone-500']));
		expect(getTailwindColors().map((color) => color.name)).toEqual(['black', 'white', ...expected]);
	});

	it('lists the older family first when colors are identical', () => {
		expect(names('#FAFAFA', 3)).toEqual(['zinc-50', 'neutral-50', 'mauve-50']);
	});

	it('flags only the families added in Tailwind CSS v4.2', () => {
		const flagged = getTailwindColors().filter((color) => color.minVersion);
		const families = new Set(flagged.map((color) => color.name.split('-')[0]));

		expect([...families].sort()).toEqual(['mauve', 'mist', 'olive', 'taupe']);
		expect(flagged.every((color) => color.minVersion === '4.2')).toBe(true);
	});

	it('returns the requested number of matches, nearest first, without repeats', () => {
		const matches = findMultipleMatches('#FF5733', 8);
		const distances = matches.map((match) => match.distance);

		expect(matches).toHaveLength(8);
		expect(distances).toEqual([...distances].sort((a, b) => a - b));
		expect(new Set(matches.map((match) => match.color.name)).size).toBe(8);
	});

	it('ignores letter case', () => {
		expect(names('#ff5733')).toEqual(names('#FF5733'));
	});

	it('finds a match for colors across the whole RGB range', () => {
		const steps = [0, 51, 102, 153, 204, 255];
		const hex = (n: number) => n.toString(16).padStart(2, '0');

		for (const r of steps)
			for (const g of steps)
				for (const b of steps) {
					const input = `#${hex(r)}${hex(g)}${hex(b)}`;
					expect(findMultipleMatches(input, 1), input).toHaveLength(1);
				}
	});

	it.each([
		['#000000', 'black'],
		['#FFFFFF', 'white'],
		['#FF5733', 'orange-600'],
		['#54A0FF', 'blue-400'],
		['#4ECDC4', 'teal-400'],
		['#737373', 'neutral-500']
	])('matches %s to %s', (input, expected) => {
		expect(names(input, 1)).toEqual([expected]);
	});
});
