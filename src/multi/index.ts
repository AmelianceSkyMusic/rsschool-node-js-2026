import cluster from 'node:cluster';
import os from 'node:os';
import { loadEnvFile } from 'node:process';
import { createPrimaryApp } from './app/primary-app.ts';
import { createWorkerApp } from './app/worker-app.ts';
import type { Worker } from './types/worker.ts';

loadEnvFile();

let port: number | null = process.env.PORT ? Number(process.env.PORT) : null;
if (!port) {
	port = 4000;
	console.warn(`PORT is not defined, using default port ${port}!`);
}

if (cluster.isPrimary) {
	const availableParallelism = os.availableParallelism();
	const availableWorkers = availableParallelism - 1;
	console.log('Available parallelism: ', availableParallelism);
	console.log('Forking', availableWorkers, 'workers...');

	const workers = [] as Worker[];
	for (let i = 0; i < availableWorkers; i++) {
		const clusterPort = port + i + 1;
		const worker = cluster.fork({ CLUSTER_PORT: clusterPort });

		workers.push({ port: clusterPort, worker, pid: Number(worker.process.pid) });
	}

	const app = createPrimaryApp(workers);
	app.listen({ port: port }, () => {
		console.log('Cluster running on PORT', port, '[Primary]');
	});
} else {
	const clusterPort = process.env.CLUSTER_PORT ? Number(process.env.CLUSTER_PORT) : null;
	if (!clusterPort) {
		console.error('CLUSTER_PORT is not defined!');
		process.exit(1);
	}
	const app = createWorkerApp();
	app.listen({ port: clusterPort }, () => {
		console.log('Cluster running on PORT', clusterPort, '[Worker]');
	});
}
