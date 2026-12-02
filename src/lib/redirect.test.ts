import { describe, expect, it } from 'vitest';
import worker from '../../redirect/index.js';

describe('redirect worker', () => {
	it('301s to the canonical host and preserves path and query', () => {
		const request = new Request('https://www.tthewjohnson.com/blog/hello-world?x=1');
		const response = worker.fetch(request);
		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe(
			'https://ma.tthewjohnson.com/blog/hello-world?x=1'
		);
	});
});
