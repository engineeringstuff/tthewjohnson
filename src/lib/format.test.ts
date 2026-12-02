import { describe, expect, it } from 'vitest';
import { formatDate } from './format';

describe('formatDate', () => {
	it('formats a date with an ordinal suffix', () => {
		expect(formatDate('2023-06-16')).toBe('16th June 2023');
	});

	it('uses st, nd and rd suffixes', () => {
		expect(formatDate('2023-06-01')).toBe('1st June 2023');
		expect(formatDate('2023-06-02')).toBe('2nd June 2023');
		expect(formatDate('2023-06-23')).toBe('23rd June 2023');
	});

	it('does not use teen suffixes', () => {
		expect(formatDate('2023-06-11')).toBe('11th June 2023');
		expect(formatDate('2023-06-12')).toBe('12th June 2023');
		expect(formatDate('2023-06-13')).toBe('13th June 2023');
	});

	it('rejects an invalid date', () => {
		expect(() => formatDate('not-a-date')).toThrow('Invalid date: not-a-date');
	});
});
