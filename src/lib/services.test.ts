import { describe, expect, it } from 'vitest';
import { featuredService, serviceColors, serviceDomains } from './services';

const colors = Object.keys(serviceColors);

function expectText(value: string) {
	expect(value.trim().length).toBeGreaterThan(0);
}

describe('service content', () => {
	it('has unique, URL-safe domain slugs', () => {
		const slugs = serviceDomains.map(({ slug }) => slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const slug of slugs) {
			expect(slug).toMatch(/^[a-z0-9-]+$/);
		}
	});

	it('uses defined colours for every domain and the featured engagement', () => {
		for (const domain of serviceDomains) {
			expect(colors).toContain(domain.color);
		}
		expect(colors).toContain(featuredService.color);
	});

	it('has complete primary services, add-ons and case studies', () => {
		for (const domain of serviceDomains) {
			expectText(domain.eyebrow);
			expectText(domain.primary.title);
			expectText(domain.primary.summary);
			expectText(domain.primary.description);
			expectText(domain.primary.goodFor);
			expect(domain.primary.includes.length).toBeGreaterThan(0);
			domain.primary.includes.forEach(expectText);

			expect(domain.additional.length).toBeGreaterThan(0);
			for (const service of domain.additional) {
				expectText(service.title);
				expectText(service.summary);
				expect(service.includes.length).toBeGreaterThan(0);
				service.includes.forEach(expectText);
			}

			expect(domain.caseStudies.length).toBeGreaterThan(0);
			for (const study of domain.caseStudies) {
				expectText(study.client);
				expectText(study.sector);
				expectText(study.challenge);
				expectText(study.work);
				expectText(study.outcome);
			}
		}
	});

	it('has a complete featured engagement', () => {
		expectText(featuredService.eyebrow);
		expectText(featuredService.title);
		expectText(featuredService.summary);
		expectText(featuredService.description);
		expectText(featuredService.goodFor);
		expect(featuredService.includes.length).toBeGreaterThan(0);
		featuredService.includes.forEach(expectText);
	});
});
