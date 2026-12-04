import { describe, expect, it } from 'vitest';
import { bookingUrl } from './booking';
import siteMetaData from './siteMetaData';

describe('bookingUrl', () => {
	it('adds the service to the booking URL', () => {
		const url = new URL(bookingUrl('Technology Direction Review'));
		expect(`${url.origin}${url.pathname}`).toBe(siteMetaData.bookingUrl);
		expect(url.searchParams.get(siteMetaData.bookingServiceParam)).toBe(
			'Technology Direction Review'
		);
	});

	it('supports the default intro call', () => {
		const url = new URL(bookingUrl('Intro call'));
		expect(url.searchParams.get(siteMetaData.bookingServiceParam)).toBe('Intro call');
	});

	it('returns an absolute https URL', () => {
		expect(new URL(bookingUrl('anything')).protocol).toBe('https:');
	});
});
