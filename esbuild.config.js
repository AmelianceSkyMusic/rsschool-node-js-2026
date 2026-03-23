import * as esbuild from 'esbuild';

esbuild
	.build({
		entryPoints: ['src/index.ts'],
		bundle: true,
		packages: 'external',
		platform: 'node',
		format: 'esm',
		outfile: 'dist/index.js',
		sourcemap: true,
		minify: true,
	})
	.catch(() => process.exit(1));
