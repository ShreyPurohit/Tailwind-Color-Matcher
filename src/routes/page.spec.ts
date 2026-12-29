import { render } from 'svelte/server';
import { describe, expect, it, vi } from 'vitest';
import Page from './+page.svelte';

// SvelteKit's client navigation needs a running app
vi.mock('$app/navigation', () => ({ goto: vi.fn() }));

// Icons are decorative here, and loading the full set takes over a minute
vi.mock(
	'lucide-svelte',
	() =>
		new Proxy(
			{},
			{ has: () => true, get: (_, name) => (name === 'then' ? undefined : () => undefined) }
		)
);

const renderPage = (initialColor: string) => {
	const url = `https://example.com/?color=${encodeURIComponent(initialColor)}`;
	return render(Page, { props: { data: { url, initialColor } } });
};

describe('server-rendered page', () => {
	it('contains the match for a shared color', () => {
		const { body, head } = renderPage('#737373');

		expect(body).toContain('bg-neutral-500');
		expect(body).toContain('text-neutral-500');
		expect(body).toContain('border-neutral-500');
		expect(head).toContain('neutral-500');
	});

	it('lists the best match among the options, so it can be selected again', () => {
		const { body } = renderPage('#737373');
		const options = body.slice(body.indexOf('Closest Matches'));

		expect(options).toContain('neutral-500');
		expect(options).toContain('stone-500');
	});

	it('tells screen readers which option is selected', () => {
		const { body } = renderPage('#737373');
		const options = body.slice(body.indexOf('Closest Matches'));

		expect(options.match(/aria-pressed="true"/g)).toHaveLength(1);
		expect(options.match(/aria-pressed="false"/g)).toHaveLength(7);
	});

	it('gives every button in the results a name', () => {
		const { body } = renderPage('#737373');
		const buttons = [...body.matchAll(/<button([^>]*)>(.*?)<\/button>/gs)];
		const unnamed = buttons.filter(
			([, attributes, content]) =>
				!attributes.includes('aria-label') && !content.replace(/<[^>]*>/g, '').trim()
		);

		expect(buttons.length).toBeGreaterThan(0);
		expect(unnamed).toEqual([]);
	});

	it('keeps transparency in the classes and the shared link', () => {
		const { body, head } = renderPage('bg-[#54A0FF]/50');

		expect(body).toContain('bg-blue-400/50');
		expect(body).toContain('border-blue-400/50');
		expect(head).toContain('?color=%2354A0FF80');
	});

	it('connects an error to the input', () => {
		const { body } = renderPage('#12');

		expect(body).toContain('aria-invalid="true"');
		expect(body).toMatch(/id="color-input-error"[^>]*>.*No color found/s);
	});

	it('shows the empty state without a color', () => {
		const { body } = renderPage('');

		expect(body).toContain('Ready to Match Colors');
		expect(body).not.toContain('Color Match Results');
	});
});
