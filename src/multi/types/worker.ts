import type cluster from 'node:cluster';

export type Worker = { port: number; worker: cluster.Worker; pid: number };
