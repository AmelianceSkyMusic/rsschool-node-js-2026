import type { Products } from '../types/product/products.ts';
import { loadEnvFile } from 'node:process';

loadEnvFile();

export type InitDbData = {
	products: Products;
};

export const initDbData: InitDbData = {
	products: {},
};
