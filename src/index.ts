import { loadEnvFile } from 'node:process';
import { app } from './app.ts';

loadEnvFile();

let port = process.env.PORT;
if (!port) {
	port = '4000';
	console.warn(`PORT is not defined, using default port ${port}!`);
}

app.listen({ port: Number(port) }, (err, address) => {
	if (err) {
		console.error(err);
		process.exit(1);
	}
	console.log(`Server listening at ${address}`);
});
