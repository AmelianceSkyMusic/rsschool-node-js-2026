import type { Product } from '../product.ts';

export type UpdateProductRequest = Partial<Omit<Product, 'id'>>;
