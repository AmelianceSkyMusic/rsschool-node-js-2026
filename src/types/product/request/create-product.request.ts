import type { Product } from '../product.ts';

export type CreateProductRequest = Omit<Product, 'id'>;
