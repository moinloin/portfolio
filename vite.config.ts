import { defineConfig } from 'vitest/config';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter: adapter({ precompress: true }),

			// Replaces the helmet CSP of the old Express server. SvelteKit adds
			// nonces for its own inline scripts automatically.
			csp: {
				directives: {
					'default-src': ['self'],
					'script-src': ['self', 'https://umami.loiskauffungen.com'],
					'style-src': [
						'self',
						'unsafe-inline',
						'https://use.typekit.net',
						'https://p.typekit.net'
					],
					'img-src': ['self', 'data:', 'blob:', 'https:'],
					'font-src': ['self', 'https://use.typekit.net', 'data:'],
					'connect-src': ['self', 'https://umami.loiskauffungen.com'],
					'media-src': ['self', 'blob:'],
					'worker-src': ['self', 'blob:'],
					'child-src': ['self', 'blob:'],
					'frame-src': ['none'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self'],
					'frame-ancestors': ['none']
				}
			}
		})
	],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
