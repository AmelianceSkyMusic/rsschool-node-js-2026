import type { FastifyInstance } from 'fastify';
import { productsController } from './products/products.module.ts';

export const createRoutes = (app: FastifyInstance) => {
	app.register(productsController, { prefix: '/api/products' });
};
