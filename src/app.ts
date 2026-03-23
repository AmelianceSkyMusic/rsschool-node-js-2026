import type { FastifyError } from 'fastify';
import fastify from 'fastify';
import { createRoutes } from './create-routes.ts';

const createApp = () => {
	const server = fastify({
		ajv: {
			customOptions: {
				coerceTypes: false,
				removeAdditional: false,
			},
		},
	});

	createRoutes(server);

	server.setNotFoundHandler((_request, reply) => {
		reply.status(404).send({ message: 'Not Found' });
	});

	server.setErrorHandler((error: FastifyError, _request, reply) => {
		if (error.validation) {
			return reply.status(400).send({
				message: error.message,
			});
		}

		reply.status(500).send({ message: 'Internal Server Error' });
	});

	return server;
};

export const app = createApp();
