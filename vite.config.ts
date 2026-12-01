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
			adapter: adapter({ worker: true }),
			extensions: ['.svelte', '.md'],
			preprocess: [vitePreprocess()]
		})
	],
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
