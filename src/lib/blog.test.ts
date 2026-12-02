import { describe, expect, it } from 'vitest';
import { getPosts } from './blog';

const postFiles = import.meta.glob('/src/routes/blog/\\(posts\\)/*/+page.md');

describe('getPosts', () => {
	const posts = getPosts();

	it('returns every markdown post', () => {
		expect(posts).toHaveLength(Object.keys(postFiles).length);
	});

	it('includes the low-performing-teams post and excludes the demo', () => {
		const urls = posts.map((post) => post.url);
		expect(urls).toContain('/blog/low-performing-teams');
		expect(urls).not.toContain('/blog/demo');
	});

	it('sorts posts newest first', () => {
		const timestamps = posts.map((post) => Date.parse(post.date));
		expect(timestamps).toEqual([...timestamps].sort((a, b) => b - a));
	});

	it('gives every post valid metadata and a unique url', () => {
		for (const post of posts) {
			expect(post.title.length).toBeGreaterThan(0);
			expect(post.description.length).toBeGreaterThan(1);
			expect(post.description).not.toBe('.');
			expect(Number.isNaN(Date.parse(post.date))).toBe(false);
			expect(post.url).toMatch(/^\/blog\/[a-z0-9-]+$/);
			expect(post.displayDate).toMatch(/^\d{1,2}(st|nd|rd|th) [A-Z][a-z]+ \d{4}$/);
		}

		const urls = posts.map((post) => post.url);
		expect(new Set(urls).size).toBe(urls.length);
	});
});
