import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import siteConfig from './siteConfig.json';
import siteMetaData from './siteMetaData';

describe('siteMetaData', () => {
	it('uses the shared absolute site URL without a trailing slash', () => {
		expect(siteMetaData.siteUrl).toBe(siteConfig.siteUrl);
		expect(siteMetaData.siteUrl).toMatch(/^https:\/\/[^/]+$/);
	});

	it('points local assets at existing absolute paths', () => {
		for (const asset of [siteMetaData.author_image, siteMetaData.image]) {
			expect(asset.startsWith('/')).toBe(true);
			expect(existsSync(`static${asset}`)).toBe(true);
		}
	});

	it('has a valid booking URL and service parameter', () => {
		const url = new URL(siteMetaData.bookingUrl);
		expect(url.protocol).toBe('https:');
		expect(siteMetaData.bookingServiceParam.length).toBeGreaterThan(0);
	});

	it('has an IndexNow key file that matches the shared config', () => {
		const keyFile = `static/${siteConfig.indexNowKey}.txt`;
		expect(existsSync(keyFile)).toBe(true);
		expect(readFileSync(keyFile, 'utf8').trim()).toBe(siteConfig.indexNowKey);
	});
});
