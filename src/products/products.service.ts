import { db } from '../db/db.ts';
import type { IdRequest } from '../types/common/request/id.request.ts';
import type { CreateProductRequest } from '../types/product/request/create-product.request.ts';
import type { UpdateProductRequest } from '../types/product/request/update-product.request.ts';

export const productsService = {
	getProducts: () => {
		return db.products.getAll();
	},
	getProductById: ({ id }: IdRequest) => {
		return db.products.getById({ id });
	},
	addProduct: (product: CreateProductRequest) => {
		return db.products.add(product);
	},
	updateProduct: ({ id, ...product }: IdRequest & UpdateProductRequest) => {
		return db.products.update({ id, ...product });
	},
	deleteProductById: ({ id }: IdRequest) => {
		return db.products.deleteById({ id });
	},
};
