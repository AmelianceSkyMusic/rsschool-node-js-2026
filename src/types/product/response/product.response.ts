import type { Product } from '../product.ts';

export type ProductResponse = Omit<Product, 'id'>;
