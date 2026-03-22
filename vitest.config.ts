/// <reference types="vitest/config" />

import { defineConfig } from 'vite';

export default defineConfig({
	test: {
		environment: 'node',
		globals: true,
		include: ['src/**/*.test.{ts,js}', 'src/**/*.integration.{ts,js}'],
		exclude: ['**/node_modules/**', '**/._backup/**'],
		includeSource: ['./src/**/*.{js,ts}'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json', 'html'],
			reportsDirectory: '.tests/coverage',
		},
	},
});
