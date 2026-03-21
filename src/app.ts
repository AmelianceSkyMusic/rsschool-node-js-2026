import fastify from 'fastify';

const createApp = () => {
	const server = fastify();

	return server;
};

export const app = createApp();
