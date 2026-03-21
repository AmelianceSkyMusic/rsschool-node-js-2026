import type { IdRequest } from '../types/common/request/id.request.ts';
import type { Product } from '../types/product/product.ts';
import type { CreateProductRequest } from '../types/product/request/create-product.request.ts';
import type { UpdateProductRequest } from '../types/product/request/update-product.request.ts';
import type { CreateStore } from '../utils/create-store.ts';
import type { InitDbData } from './init-db-data.ts';
import type { ProductActions } from './types/product.actions.ts';

export const createProductsActions = ({ get, set }: CreateStore<InitDbData>): ProductActions => ({
	products: {
		getAll() {
			return Object.values(get().products);
		},
		getById({ id }: IdRequest) {
			return get().products[id] || null;
		},
		add({ name, description, price, category, inStock }: CreateProductRequest) {
			const newProduct: Product = {
				id: crypto.randomUUID(),
				name,
				description,
				price,
				category,
				inStock,
			};

			set((prev) => ({ ...prev, products: { ...prev.products, [newProduct.id]: newProduct } }));

			return newProduct;
		},
		update: ({
			id,
			name,
			description,
			price,
			category,
			inStock,
		}: IdRequest & UpdateProductRequest) => {
			const product = get().products[id];
			if (!product) return null;

			const updates = {} as Product;

			if (name != undefined) updates.name = name;
			if (description != undefined) updates.description = description;
			if (price != undefined) updates.price = price;
			if (category != undefined) updates.category = category;
			if (inStock != undefined) updates.inStock = inStock;

			const updatedProduct = { ...product, ...updates };

			set((prev) => ({
				...prev,
				products: { ...prev.products, [id]: updatedProduct },
			}));

			return updatedProduct;
		},
		deleteById: ({ id }: IdRequest) => {
			const products = get().products;
			const productToDelete = products[id];
			if (!productToDelete) return false;

			const filteredProducts = Object.fromEntries(
				Object.entries(products).filter(([productId]) => productId !== id),
			);
			set((prev) => ({ ...prev, products: filteredProducts }));

			return Object.keys(filteredProducts).length < Object.keys(products).length;
		},
	},
});
