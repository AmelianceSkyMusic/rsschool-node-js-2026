export const updateProductRequestSchema = {
	body: {
		type: 'object',
		additionalProperties: false,
		minProperties: 1,
		properties: {
			name: { type: 'string' },
			description: { type: 'string' },
			price: { type: 'number', exclusiveMinimum: 0 },
			category: { type: 'string' },
			inStock: { type: 'boolean' },
		},
	},
};
