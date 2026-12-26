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
	const data = { title: '', description: '', canonical: '', url, initialColor };
	// The page only reads `url` and `initialColor`
	return render(Page, { props: { data: data as never } });
};

describe('server-rendered page', () => {
	it('contains the match for a shared color', () => {
		const { body, head } = renderPage('#737373');

		expect(body).toContain('bg-neutral-500');
		expect(body).not.toContain('No Close Match Found');
		expect(head).toContain('neutral-500');
	});

	it('lists the best match among the options, so it can be selected again', () => {
		const { body } = renderPage('#737373');
		const options = body.slice(body.indexOf('Closest Matches'));

		expect(options).toContain('neutral-500');
		expect(options).toContain('stone-500');
	});

	it('shows the empty state without a color', () => {
		const { body } = renderPage('');

		expect(body).toContain('Ready to Match Colors');
		expect(body).not.toContain('Color Match Results');
	});
});
