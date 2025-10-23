// Solution for Exercise 3: Product Type Guard

// 1. Discriminated union type
type PhysicalProduct = {
	type: 'physical';
	id: string;
	weightKg: number;
};
type DigitalProduct = {
	type: 'digital';
	id: string;
	downloadUrl: string;
};
type Product = PhysicalProduct | DigitalProduct;

// 2. isPhysicalProduct type guard
function isPhysicalProduct(obj: unknown): obj is PhysicalProduct {
	if (typeof obj !== 'object' || obj === null) return false;
	const o = obj as Record<string, unknown>;

	return (
		o.type === 'physical' &&
		typeof o.id === 'string' &&
		typeof o.weightKg === 'number'
	);
}

// 3. isDigitalProduct type guard
function isDigitalProduct(obj: unknown): obj is DigitalProduct {
	if (typeof obj !== 'object' || obj === null) return false;
	const o = obj as Record<string, unknown>;

	return (
		o.type === 'digital' &&
		typeof o.id === 'string' &&
		typeof o.downloadUrl === 'string'
	);
}

// 4. processProduct with conditional return type
type ProcessResult<T extends Product> = T extends PhysicalProduct
	? { shipping: true; weightKg: number }
	: T extends DigitalProduct
	? { download: string }
	: never;

function processProduct<T extends Product>(
	product: T
): ProcessResult<T> {
	if (product.type === 'physical') {
		return {
			shipping: true,
			weightKg: product.weightKg,
		} as ProcessResult<T>;
	} else if (product.type === 'digital') {
		return { download: product.downloadUrl } as ProcessResult<T>;
	}
  throw new Error('Unsupported product type');
}

// 5. Example usage
const rawPhysical = { type: 'physical', id: 'p1', weightKg: 2.5 };
const rawDigital = {
	type: 'digital',
	id: 'd1',
	downloadUrl: 'https://example.com/file',
};

if (isPhysicalProduct(rawPhysical)) {
	const result = processProduct(rawPhysical);
	// result: { shipping: true, weightKg: number }
}

if (isDigitalProduct(rawDigital)) {
	const result = processProduct(rawDigital);
	// result: { download: string }
}
