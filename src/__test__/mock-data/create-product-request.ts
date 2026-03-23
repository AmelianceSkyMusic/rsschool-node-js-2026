import type { CreateProductRequest } from '../../types/product/request/create-product.request.ts';

export const createProductRequest: CreateProductRequest = {
	name: 'Product 1',
	description: 'Description 1',
	price: 10,
	category: 'Category 1',
	inStock: true,
};
