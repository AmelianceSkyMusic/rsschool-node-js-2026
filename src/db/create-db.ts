import { createStore } from '../utils/create-store.ts';
import type { InitDbData } from './init-db-data.ts';
import { initDbData } from './init-db-data.ts';
import { createProductsActions } from './products.ts';
import type { ProductActions } from './types/product.actions.ts';

export type Actions = ProductActions;

export const createDb = () =>
	createStore<InitDbData, Actions>(initDbData, (store) => ({
		...createProductsActions(store),
	}));
