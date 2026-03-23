import type { IdRequest } from '../../types/common/request/id.request.ts';
import type { CreateProductRequest } from '../../types/product/request/create-product.request.ts';
import type { UpdateProductRequest } from '../../types/product/request/update-product.request.ts';
import { WORKER_COMMAND } from '../constants/worker-command.ts';
import { sendDbRequest } from '../helpers/send-db-request.ts';

export const productsService = {
	getProducts: async () => {
		return await sendDbRequest(WORKER_COMMAND.GET_ALL, {});
	},
	getProductById: async ({ id }: IdRequest) => {
		return await sendDbRequest(WORKER_COMMAND.GET_BY_ID, { id });
	},
	addProduct: async (product: CreateProductRequest) => {
		return await sendDbRequest(WORKER_COMMAND.ADD, product);
	},
	updateProduct: async ({ id, ...product }: IdRequest & UpdateProductRequest) => {
		return await sendDbRequest(WORKER_COMMAND.UPDATE, { id, ...product });
	},
	deleteProductById: async ({ id }: IdRequest) => {
		return await sendDbRequest(WORKER_COMMAND.DELETE, { id });
	},
};
