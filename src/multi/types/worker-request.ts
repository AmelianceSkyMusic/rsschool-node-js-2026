import { WORKER_COMMAND } from '../constants/worker-command.ts';

type WorkerAction = (typeof WORKER_COMMAND)[keyof typeof WORKER_COMMAND];

export interface WorkerRequest<T = any> {
	requestId: string;
	type: string;
	action: WorkerAction;
	payload?: T;
}
