import { describe, expect, it } from 'vitest';
import { extractHexColor } from './colorValidation';

describe('extractHexColor', () => {
	it.each([
		['#FF5733', '#FF5733'],
		['ff5733', '#FF5733'],
		['  #ff5733 ', '#FF5733']
	])('normalizes %j', (input, expected) => {
		expect(extractHexColor(input)).toBe(expected);
	});

	it.each(['', '#', '#FF573', '#GGGGGG', '##FF573', 'not a color'])('rejects %j', (input) => {
		expect(extractHexColor(input)).toBeNull();
	});
});
