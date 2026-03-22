import fastify from 'fastify';
import { db } from '../../db/db.ts';
import { WORKER_MESSAGE_TYPE } from '../constants/worker-message-type.ts';
import type { WorkerRequest } from '../types/worker-request.ts';
import type { WorkerResponse } from '../types/worker-response.ts';
import type { Worker } from '../types/worker.ts';

const startPortIncrement = 0;
let portIncrement = 0;
let startPort = 0;
let maxPortIncrement = 0;

export const createPrimaryApp = (workers: Worker[]) => {
	startPort = workers[0].port;
	maxPortIncrement = workers.length;

	const app = fastify();

	app.setErrorHandler((_error, _request, reply) => {
		reply.status(500).send({ message: 'Internal Server Error' });
	});

	for (const { worker } of workers) {
		worker.on('message', (message: WorkerRequest) => {
			if (message.type === WORKER_MESSAGE_TYPE.DB_REQUEST) {
				const result = db.products[message.action](message.payload);

				const response: WorkerResponse = {
					requestId: message.requestId,
					type: WORKER_MESSAGE_TYPE.DB_RESPONSE,
					action: message.action,
					result,
				};

				worker.send(response);
			}
		});
	}

	app.all('*', async (request, reply) => {
		const workerPort = startPort + portIncrement;
		console.log('┌ Worker port:', workerPort);
		const workerBaseUrl = `http://localhost:${workerPort}${request.url}`;

		const method = request.method;

		const { host, 'content-length': contentLength, ...safeHeaders } = request.headers;
		const headers = new Headers(safeHeaders as Record<string, string>);

		const body = request?.body ? JSON.stringify(request.body) : undefined;

		const fetchResponse = await fetch(workerBaseUrl, { method, headers, body });
		try {
			const response = await fetchResponse.json();
			reply.code(fetchResponse.status).send(response);
		} catch {
			reply.code(fetchResponse.status).send();
		}
		const nextPortIncrement = portIncrement + 1;
		portIncrement =
			nextPortIncrement >= maxPortIncrement ? startPortIncrement : nextPortIncrement;
	});

	return app;
};
