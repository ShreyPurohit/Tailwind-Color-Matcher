<script lang="ts">
	import { SITE_NAME, SITE_URL } from '#lib/site.ts';

	interface Props {
		title: string;
		description: string;
		/** Preferred address for search engines, e.g. "/about/" */
		path: string;
		/** Address link previews describe, when it differs from `path` */
		sharePath?: string;
	}

	let { title, description, path, sharePath = path }: Props = $props();
</script>

<!-- The only source of page titles and preview tags. Don't repeat them in app.html or layouts. -->
<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{SITE_URL}{path}" />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{SITE_URL}{sharePath}" />
	<meta property="og:image" content="{SITE_URL}/og-image.png" />

	<!-- X reads the title, description and image from the Open Graph tags -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content="@ShreyPurohit" />
</svelte:head>
