import { WORKER_MESSAGE_TYPE } from '../constants/worker-message-type.ts';
import type { WorkerRequest } from '../types/worker-request.ts';
import type { WorkerResponse } from '../types/worker-response.ts';

export function sendDbRequest(action: WorkerRequest['action'], payload: WorkerRequest['payload']) {
	const requestId = crypto.randomUUID();

	console.log('└ Action:', action);

	return new Promise((resolve) => {
		const handler = (message: WorkerResponse) => {
			if (message.type === WORKER_MESSAGE_TYPE.DB_RESPONSE && message.requestId === requestId) {
				process.off('message', handler);
				resolve(message.result);
			}
		};

		const response: WorkerRequest = {
			requestId,
			type: WORKER_MESSAGE_TYPE.DB_REQUEST,
			action,
			payload,
		};

		process.on('message', handler);
		process.send?.(response);
	});
}
