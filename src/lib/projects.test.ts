import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projects } from './projects';

describe('projects', () => {
	it('has unique, non-empty titles', () => {
		const titles = projects.map(({ title }) => title);
		expect(new Set(titles).size).toBe(titles.length);
		for (const title of titles) {
			expect(title.trim().length).toBeGreaterThan(0);
		}
	});

	it('has a description for every project', () => {
		for (const project of projects) {
			expect(project.description.trim().length).toBeGreaterThan(0);
		}
	});

	it('has valid links when provided', () => {
		for (const project of projects) {
			for (const url of [project.link, project.repository]) {
				if (url) {
					const parsed = new URL(url);
					expect(['http:', 'https:']).toContain(parsed.protocol);
				}
			}
		}
	});

	it('has existing local image assets when provided', () => {
		for (const project of projects) {
			if (project.image) {
				expect(project.image.startsWith('/')).toBe(true);
				expect(existsSync(`static${project.image}`)).toBe(true);
			}
		}
	});

	it('has a cache rule for every project image and no stale project rules', () => {
		const headers = readFileSync('_headers', 'utf8');
		const images = projects.flatMap((project) => (project.image ? [project.image] : []));
		const rules = [...headers.matchAll(/^(\/images\/projects\/\S+)$/gm)].map((match) => match[1]);

		expect(new Set(rules)).toEqual(new Set(images));

		for (const image of images) {
			const escaped = image.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			expect(headers).toMatch(new RegExp(`${escaped}\\n\\s+Cache-Control: public, max-age=3600`));
		}
	});

	it('keeps the Applied Language Solutions acquisition figure consistent', () => {
		const files = ['src/lib/projects.json', 'src/lib/services.ts', 'src/routes/about/+page.svelte'];

		for (const file of files) {
			const text = readFileSync(file, 'utf8');
			expect(text, file).toMatch(/£67\.5(?:M| million)/);
			expect(text, file).not.toMatch(/£60M|£60 million|£65M/);
		}
	});
});
