import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
	// Extract color from URL if present for better SEO and sharing
	const searchParams = url.searchParams;
	const colorParam = searchParams.get('color');

	return {
		initialColor: colorParam || ''
	};
};

export const prerender = false;
export const ssr = true;
