import { describe, expect, test } from 'vitest';

import { app } from '../../app.ts';
import { isValidUUID } from '../helpers/is-valid-uuid.ts';
import { createProductRequest } from '../mock-data/create-product-request.ts';
import { updateProductRequest } from '../mock-data/update-product-request.ts';

describe('CRUD Scenario', () => {
	let productId: string;

	test('GET api/products → an empty array', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: '/api/products',
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(200);

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});

	test('POST api/products → new product created and response contain record new product', async () => {
		const fetchResponse = await app.inject({
			method: 'POST',
			url: '/api/products',
			body: createProductRequest,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(201);

		expect(resp).toBeTypeOf('object');
		expect(Array.isArray(resp)).toBe(false);
		expect(resp).toBeDefined();

		expect(resp.name).toBe(createProductRequest.name);
		expect(resp.description).toBe(createProductRequest.description);
		expect(resp.price).toBe(createProductRequest.price);
		expect(resp.category).toBe(createProductRequest.category);
		expect(resp.inStock).toBe(createProductRequest.inStock);

		expect(resp.id).toBeDefined();
		expect(resp.id).toBeTypeOf('string');

		const id = String(resp.id);
		expect(isValidUUID(id)).toBe(true);

		productId = id;
	});

	test('GET api/products/{productId} → created record get by id is expected as created before', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: `/api/products/${productId}`,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(200);

		expect(resp).toBeTypeOf('object');
		expect(Array.isArray(resp)).toBe(false);

		expect(resp).toBeDefined();

		expect(resp.name).toBe(createProductRequest.name);
		expect(resp.description).toBe(createProductRequest.description);
		expect(resp.price).toBe(createProductRequest.price);
		expect(resp.category).toBe(createProductRequest.category);
		expect(resp.inStock).toBe(createProductRequest.inStock);

		expect(resp.id).toBeDefined();
		expect(resp.id).toBeTypeOf('string');

		const id = String(resp.id);
		expect(isValidUUID(id)).toBe(true);
	});

	test('PUT api/products/{productId} → product by id is updated and response contain object with same id', async () => {
		const fetchResponse = await app.inject({
			method: 'PUT',
			url: `/api/products/${productId}`,
			body: updateProductRequest,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(200);

		expect(resp.name).toBe(updateProductRequest.name);
		expect(resp.description).toBe(updateProductRequest.description);
		expect(resp.price).toBe(updateProductRequest.price);

		expect(resp.category).toBe(createProductRequest.category);
		expect(resp.inStock).toBe(createProductRequest.inStock);

		expect(resp.id).toBeDefined();
		expect(resp.id).toBeTypeOf('string');
		expect(resp.id).toBe(productId);
	});

	test('DELETE api/products/{productId} → expect success response for delete', async () => {
		const fetchResponse = await app.inject({
			method: 'DELETE',
			url: `/api/products/${productId}`,
		});

		expect(fetchResponse.statusCode).toBe(204);
	});

	test('GET api/products/{productId} → object with id is deleted', async () => {
		const fetchResponse = await app.inject({
			method: 'GET',
			url: `/api/products/${productId}`,
		});
		const resp = await fetchResponse.json();

		expect(fetchResponse.statusCode).toBe(404);

		expect(resp.message).toBe('Product not found');
	});
});
