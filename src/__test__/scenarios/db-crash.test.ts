vi.mock('../../db/db.ts', () => {
	return {
		db: {
			products: {
				getAll: vi.fn(() => []),
			},
		},
	};
});

import { describe, expect, test, vi } from 'vitest';
import { app } from '../../app.ts';
import { db } from '../../db/db.ts';

describe('DB Crash Scenario', () => {
	test('GET api/products → an empty array', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});
		const resp = await fetchResponse.json();

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});

	test('GET api/products → 500', async () => {
		vi.mocked(db.products.getAll).mockImplementationOnce(() => {
			throw new Error('DB Crash');
		});

		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});

		expect(fetchResponse.statusCode).toBe(500);
	});

	test('GET api/products → an empty array', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});
		const resp = await fetchResponse.json();

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});
});
