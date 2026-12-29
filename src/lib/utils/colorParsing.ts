import chroma from 'chroma-js';

export interface ParsedColor {
	/** Solid color, e.g. "#54A0FF" */
	hex: string;
	/** Whole percentage, only set when the color is partly transparent */
	opacity?: number;
	/** Hex including any transparency, for links to this color */
	linkValue: string;
}

const BARE_HEX = /^(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})$/i;
const COLOR =
	/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|(?<![\w-])(?:rgb|hsl)a?\([^()]*\)|(?<![\w-])oklch\([^()]*\)/i;
// Tailwind's opacity modifier, as in bg-[#54A0FF]/50
const OPACITY_MODIFIER = /^\]\/(\d{1,2}|100)(?!\w)/;

/**
 * Reads the first color in a text, so code can be pasted as it is:
 * "#54A0FF", "color: rgb(84 160 255);" or "bg-[#54A0FF]/50".
 */
export function parseColor(input: string): ParsedColor | null {
	const text = input.trim();
	const match = COLOR.exec(BARE_HEX.test(text) ? `#${text}` : text);
	if (!match) return null;

	// Tailwind classes use underscores for spaces
	const color = match[0].toLowerCase().replaceAll('_', ' ');
	if (!chroma.valid(color)) return null;

	const parsed = chroma(color);
	const modifier = OPACITY_MODIFIER.exec(match.input.slice(match.index + match[0].length));
	const opacity = modifier ? Number(modifier[1]) : Math.round(parsed.alpha() * 100);
	const hex = parsed.hex('rgb').toUpperCase();

	if (opacity === 100) return { hex, linkValue: hex };
	return {
		hex,
		opacity,
		linkValue: parsed
			.alpha(opacity / 100)
			.hex('rgba')
			.toUpperCase()
	};
}
