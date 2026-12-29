import colors from 'tailwindcss/colors';
import { describe, expect, it } from 'vitest';
import { findMultipleMatches } from './colorMatching';
import { parseColor } from './colorParsing';

describe('parseColor', () => {
	it.each([
		['#FF5733', '#FF5733'],
		['ff5733', '#FF5733'],
		['  #ff5733 ', '#FF5733'],
		['#f53', '#FF5533'],
		['f53', '#FF5533'],
		['rgb(84, 160, 255)', '#54A0FF'],
		['rgb(84 160 255)', '#54A0FF'],
		['RGB(84,160,255)', '#54A0FF'],
		['hsl(0, 100%, 50%)', '#FF0000'],
		['hsl(0deg 100% 50%)', '#FF0000'],
		['oklch(70.7% 0.165 254.624)', '#51A2FF']
	])('reads %j', (input, hex) => {
		expect(parseColor(input)).toEqual({ hex, linkValue: hex });
	});

	it.each([
		['bg-[#54A0FF]', '#54A0FF'],
		['hover:border-[#54a0ff]', '#54A0FF'],
		['text-[rgb(84_160_255)]', '#54A0FF'],
		['text-[color:#54A0FF]', '#54A0FF'],
		['background-color: #54A0FF;', '#54A0FF'],
		['class="p-4 bg-[#54A0FF] text-[#fff]"', '#54A0FF']
	])('finds the first color in code: %j', (input, hex) => {
		expect(parseColor(input)?.hex).toBe(hex);
	});

	it.each([
		['#54A0FF80', 50],
		['rgba(84, 160, 255, 0.5)', 50],
		['rgb(84 160 255 / 25%)', 25],
		['bg-[#54A0FF]/50', 50],
		['bg-[#54A0FF]/5', 5],
		['rgb(84 160 255 / 0)', 0]
	])('separates transparency from the color: %j', (input, opacity) => {
		const color = parseColor(input);

		expect(color).toMatchObject({ hex: '#54A0FF', opacity });
		// Opening a shared link gives the same color back
		expect(parseColor(color!.linkValue)).toEqual(color);
	});

	it.each([
		'',
		'#',
		'#FF573',
		'#GGGGGG',
		'##FF573',
		'#54A0FF8011',
		'rgb(',
		'rgb()',
		'rgb(1 2)',
		'bg-blue-400',
		'var(--brand)',
		'not a color'
	])('rejects %j', (input) => {
		expect(parseColor(input)).toBeNull();
	});

	it("matches values copied from Tailwind's own theme exactly", () => {
		const [best] = findMultipleMatches(parseColor(colors.blue[400])!.hex, 1);

		expect(best).toMatchObject({ color: { name: 'blue-400' }, distance: 0 });
	});
});
