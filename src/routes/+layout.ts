import type { LayoutLoad } from './$types';

export const load: LayoutLoad = async ({ url }) => {
	return {
		url: url.href
	};
};

// Enable prerendering for better SEO
export const prerender = true;

// Enable server-side rendering
export const ssr = true;

// Enable trailing slash for consistent URLs
export const trailingSlash = 'always';
