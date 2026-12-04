import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		mdsvex({
			extensions: ['.md'],
			templates: {
				blog: new URL('./src/routes/blog/post.svelte', import.meta.url)
			},
			select_template: (id) => (id?.includes('/blog/') ? 'blog' : undefined)
		}),
		sveltekit({
			adapter: adapter({ worker: false }),
			extensions: ['.svelte', '.md'],
			preprocess: [vitePreprocess()],
			paths: { relative: false },
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					'style-src': ['self'],
					'style-src-attr': ['unsafe-inline'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'connect-src': ['self'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self'],
					'frame-ancestors': ['none'],
					'upgrade-insecure-requests': true
				}
			}
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}'],
		coverage: {
			provider: 'v8',
			include: [
				'src/lib/booking.ts',
				'src/lib/format.ts',
				'src/lib/blog.ts',
				'src/lib/projects.ts',
				'src/lib/services.ts',
				'src/lib/siteMetaData.ts',
				'src/routes/sitemap.xml/+server.ts',
				'redirect/index.js'
			],
			exclude: ['**/*.test.ts'],
			thresholds: {
				statements: 80,
				branches: 70,
				functions: 80,
				lines: 80
			}
		}
	}
});
