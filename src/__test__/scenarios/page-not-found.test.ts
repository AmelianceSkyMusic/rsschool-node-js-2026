import { app } from '../../app.ts';
import { describe, expect, test } from 'vitest';

describe('Page Not Found Scenario', () => {
	test('GET api/products → an empty array (api works)', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});
		const resp = await fetchResponse.json();

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});

	test('GET some-non/existing/resource → 404 (page not found)', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/some-non/existing/resource',
		});

		expect(fetchResponse.statusCode).toBe(404);

		const resp = await fetchResponse.json();

		expect(resp).toMatchObject({
			message: 'Not Found',
		});
	});
});
