import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [tailwindcss(), sveltekit({ adapter: adapter() })],
	test: {
		environment: 'node',
		expect: { requireAssertions: true },
		include: ['src/**/*.{test,spec}.ts']
	}
});
