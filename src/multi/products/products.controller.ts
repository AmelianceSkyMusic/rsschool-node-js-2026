import type { FastifyInstance } from 'fastify';
import { idParamSchema } from '../../common/schemas/id-param.schema.ts';
import { createProductRequestSchema } from '../../products/schemas/create-product-request.schema.ts';
import { updateProductRequestSchema } from '../../products/schemas/update-product-request.schema.ts';
import type { IdRequest } from '../../types/common/request/id.request.ts';
import type { CreateProductRequest } from '../../types/product/request/create-product.request.ts';
import type { UpdateProductRequest } from '../../types/product/request/update-product.request.ts';
import { productsService } from './products.service.ts';

export async function productsController(app: FastifyInstance) {
	app.get('/', async (_, reply) => {
		const products = await productsService.getProducts();
		reply.code(200).send(products);
	});

	app.get<{ Params: IdRequest }>(
		'/:id',
		{
			schema: {
				params: idParamSchema,
			},
		},
		async (request, reply) => {
			const { id } = request.params;

			const product = await productsService.getProductById({ id });
			if (!product) return reply.code(404).send({ message: 'Product not found' });

			reply.code(200).send(product);
		},
	);

	app.post<{ Body: CreateProductRequest }>(
		'/',
		{ schema: createProductRequestSchema },
		async (request, reply) => {
			const { name, description, price, category, inStock } = request.body;

			const products = await productsService.addProduct({
				name,
				description,
				price,
				category,
				inStock,
			});

			reply.code(201).send(products);
		},
	);

	app.put<{ Params: IdRequest; Body: UpdateProductRequest }>(
		'/:id',
		{ schema: { ...updateProductRequestSchema, params: idParamSchema } },
		async (request, reply) => {
			const { id } = request.params;

			const { name, description, price, category, inStock } = request.body;

			const product = await productsService.updateProduct({
				id,
				name,
				description,
				price,
				category,
				inStock,
			});

			if (!product) return reply.code(404).send({ message: 'Product not found' });

			reply.code(200).send(product);
		},
	);

	app.delete<{ Params: IdRequest }>(
		'/:id',
		{
			schema: {
				params: idParamSchema,
			},
		},
		async (request, reply) => {
			const { id } = request.params;

			const isDeleted = await productsService.deleteProductById({ id });
			if (!isDeleted) return reply.code(404).send({ message: 'Product not found' });

			reply.code(204).send();
		},
	);
}
