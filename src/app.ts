import fastify from 'fastify';
import { createRoutes } from './create-routes.ts';

const createApp = () => {
	const server = fastify();

	createRoutes(server);

	return server;
};

export const app = createApp();
