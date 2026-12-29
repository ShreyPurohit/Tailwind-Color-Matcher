import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import appHtml from '../app.html?raw';
import Seo from '#lib/components/Seo.svelte';
import { SITE_URL } from '#lib/site.ts';
import { GET as getRobots } from './robots.txt/+server';
import { GET as getSitemap } from './sitemap.xml/+server';

const PER_PAGE_TAGS = /<title|name="description"|rel="canonical"|property="og:|name="twitter:/;

describe('page tags', () => {
	it('come only from the Seo component', () => {
		expect(appHtml).not.toMatch(PER_PAGE_TAGS);
	});

	it('point search engines and link previews to the right addresses', () => {
		const { head } = render(Seo, {
			props: { title: 'T', description: 'D', path: '/', sharePath: '/?color=%23737373' }
		});

		expect(head).toContain(`<link rel="canonical" href="${SITE_URL}/"`);
		expect(head).toContain(`property="og:url" content="${SITE_URL}/?color=%23737373"`);
	});
});

describe('crawler files', () => {
	it('list only real pages on the public address', async () => {
		const sitemap = await (await getSitemap({} as never)).text();
		const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

		expect(pages).toEqual([`${SITE_URL}/`, `${SITE_URL}/about/`]);
	});

	it('point to the sitemap on the public address', async () => {
		const robots = await (await getRobots({} as never)).text();

		expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
	});

	it('block AI training but not visits from ChatGPT users', async () => {
		const robots = await (await getRobots({} as never)).text();

		expect(robots).toContain('User-agent: GPTBot\nDisallow: /');
		expect(robots).not.toContain('User-agent: ChatGPT-User');
	});
});
