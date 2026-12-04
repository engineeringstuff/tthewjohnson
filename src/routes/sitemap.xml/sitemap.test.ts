import { describe, expect, it } from 'vitest';
import { getPosts } from '#lib/blog';
import { projects } from '#lib/projects';
import { serviceDomains } from '#lib/services';
import siteMetaData from '#lib/siteMetaData';
import { GET } from './+server';

describe('sitemap', () => {
	it('serves XML listing the static pages and every post', async () => {
		const response = await GET();
		expect(response.status).toBe(200);
		expect(response.headers.get('content-type')).toBe('application/xml; charset=utf-8');

		const xml = await response.text();
		for (const path of [
			'/',
			'/blog',
			'/about',
			'/services',
			...(projects.length > 0 ? ['/projects'] : []),
			...serviceDomains.map(({ slug }) => `/services/${slug}`)
		]) {
			expect(xml).toContain(`<loc>${siteMetaData.siteUrl}${path}</loc>`);
		}

		for (const post of getPosts()) {
			expect(xml).toContain(`<loc>${siteMetaData.siteUrl}${post.url}</loc>`);
		}
	});
});
