import { randomUUID } from 'node:crypto';
import { describe, expect, test } from 'vitest';
import { app } from '../../app.ts';
import { createProductRequest } from '../mock-data/create-product-request.ts';
import { updateProductRequest } from '../mock-data/update-product-request.ts';

describe('Error Handling Scenario', () => {
	test('GET api/products → an empty array (api works)', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});
		const resp = await fetchResponse.json();

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});

	test('GET api/products/123 → 400 (invalid id format)', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products/123',
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(400);

		expect(resp.message).toBeTypeOf('string');
	});

	test('GET api/products/123 → 404 (product not found)', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: `/api/products/${randomUUID()}`,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(404);

		expect(resp.message).toBe('Product not found');
	});

	test('POST api/products → 400 (invalid body)', async () => {
		const { name, ...invalidCreateProductRequest } = createProductRequest;

		const fetchResponse = await app.inject({
			method: 'POST',
			url: '/api/products',
			body: invalidCreateProductRequest,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(400);

		expect(resp.message).toBeTypeOf('string');
	});

	test('PUT api/products/{productId} → 400 (invalid id format)', async () => {
		const fetchResponse = await app.inject({
			method: 'PUT',
			url: '/api/products/123',
			body: {},
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(400);

		expect(resp.message).toBeTypeOf('string');
	});

	test('PUT api/products/{productId} → 404 (product not found)', async () => {
		const fetchResponse = await app.inject({
			method: 'PUT',
			url: `/api/products/${randomUUID()}`,
			body: updateProductRequest,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(404);

		expect(resp.message).toBe('Product not found');
	});

	test('DELETE api/products/{productId} → 400 (invalid id format)', async () => {
		const fetchResponse = await app.inject({
			method: 'DELETE',
			url: '/api/products/123',
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(400);

		expect(resp.message).toBeTypeOf('string');
	});

	test('DELETE api/products/{productId} → 404 (product not found)', async () => {
		const fetchResponse = await app.inject({
			method: 'DELETE',
			url: `/api/products/${randomUUID()}`,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(404);

		expect(resp.message).toBe('Product not found');
	});
});
