import { loadEnvFile } from 'node:process';
import { describe, expect, test } from 'vitest';
import { isValidUUID } from '../../__test__/helpers/is-valid-uuid.ts';
import { createProductRequest } from '../../__test__/mock-data/create-product-request.ts';
import { updateProductRequest } from '../../__test__/mock-data/update-product-request.ts';

loadEnvFile();

let port = process.env.PORT;
if (!port) {
	port = '4000';
	console.warn(`PORT is not defined, using default port ${port}!`);
}

const BASE_URL = `http://localhost:${port}/api/products`;

describe('CRUD Multi-process Scenario', () => {
	let productId: string;
	test('GET api/products → an empty array', async () => {
		const response = await fetch(BASE_URL);
		const resp: any = await response.json();

		expect(response.status).toBe(200);

		expect(Array.isArray(resp)).toBe(true);
		expect(resp.length === 0).toBe(true);
	});

	test('POST api/products → new product created and response contain record new product', async () => {
		const response = await fetch(BASE_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(createProductRequest),
		});
		const resp: any = await response.json();

		expect(response.status).toBe(201);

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
		const response = await fetch(`${BASE_URL}/${productId}`);
		const resp: any = await response.json();

		expect(response.status).toBe(200);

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
		const response = await fetch(`${BASE_URL}/${productId}`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(updateProductRequest),
		});
		const resp: any = await response.json();

		expect(response.status).toBe(200);

		expect(resp.name).toBe(updateProductRequest.name);
		expect(resp.description).toBe(updateProductRequest.description);
		expect(resp.price).toBe(updateProductRequest.price);

		expect(resp.category).toBe(createProductRequest.category);
		expect(resp.inStock).toBe(createProductRequest.inStock);

		expect(resp.id).toBeDefined();
		expect(resp.id).toBeTypeOf('string');
		expect(resp.id).toBe(productId);
	});

	test('GET api/products → should hit different workers', async () => {
		for (let i = 0; i < 20; i++) {
			const response = await fetch(`${BASE_URL}/${productId}`);
			const resp: any = await response.json();

			expect(response.status).toBe(200);

			const id = String(resp.id);
			expect(isValidUUID(id)).toBe(true);
		}
	});

	test('DELETE api/products/{productId} → expect success response for delete', async () => {
		const response = await fetch(`${BASE_URL}/${productId}`, {
			method: 'DELETE',
		});

		expect(response.status).toBe(204);
	});

	test('GET api/products/{productId} → object with id is deleted', async () => {
		const response = await fetch(`${BASE_URL}/${productId}`);
		const resp: any = await response.json();

		expect(response.status).toBe(404);

		expect(resp.message).toBe('Product not found');
	});
});
