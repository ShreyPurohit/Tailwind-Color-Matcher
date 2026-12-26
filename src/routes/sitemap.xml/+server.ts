import { SITE_URL } from '#lib/site.ts';
import type { RequestHandler } from './$types';

const PATHS = ['/', '/about/'];

export const GET: RequestHandler = async () => {
	const urls = PATHS.map((path) => `	<url><loc>${SITE_URL}${path}</loc></url>`).join('\n');

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=3600'
		}
	});
};

export const prerender = true;
