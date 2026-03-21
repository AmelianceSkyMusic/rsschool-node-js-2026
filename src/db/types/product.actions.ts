import type { IdRequest } from '../../types/common/request/id.request.ts';
import type { Product } from '../../types/product/product.ts';
import type { CreateProductRequest } from '../../types/product/request/create-product.request.ts';
import type { UpdateProductRequest } from '../../types/product/request/update-product.request.ts';
import type { ProductResponse } from '../../types/product/response/product.response.ts';

export type ProductActions = {
	products: {
		getAll: () => ProductResponse[];
		getById: ({ id }: IdRequest) => ProductResponse | null;
		add: (product: CreateProductRequest) => Product;
		update: ({ id, ...product }: IdRequest & UpdateProductRequest) => ProductResponse | null;
		deleteById: ({ id }: IdRequest) => boolean;
	};
};
