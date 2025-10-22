// --- ANY ---
// The `any` type allows any value and disables type checking.
// You can assign anything and use the variable however you want.

let anything: any;

anything = 42;
anything = 'hello';
anything = { foo: 'bar' };

console.log(anything); // Works fine

// You can do anything with an `any` value—no type safety!
anything.someMethod(); // No TypeScript error (may fail at runtime)

// --- UNKNOWN ---
// The `unknown` type is safer than `any`.
// You can assign any value, but you can't use it without type checking.

let mystery: unknown;

mystery = 42;
mystery = 'hello';
mystery = { foo: 'bar' };

// Direct usage is NOT allowed:
mystery.someMethod(); // TypeScript error

// --- NEVER ---
// The `never` type represents values that never occur (e.g., functions that throw or never return).

// Variables of type `never` cannot be assigned any value:
let impossible: never = 123; // TypeScript error

// Example of `never` in exhaustiveness checking:
type Shape = 'circle' | 'square';
function getArea(shape: Shape): number {
	switch (shape) {
		case 'circle':
			return Math.PI * 1 * 1;
		case 'square':
			return 1 * 1;
		default:
			// If we get here, TypeScript knows this should never happen
			const _exhaustiveCheck: never = shape;
			throw new Error(`Unknown shape: ${_exhaustiveCheck}`);
	}
}

// Usage of never in conditional types
type NoEmptyString<T> = T extends '' ? never : T;

// Example usage of NoEmptyString
function processString<T extends string>(str: NoEmptyString<T>) {
	console.log('Processing string:', str);
}

processString('Hello'); // Works
processString(''); // TypeScript error: Argument of type '""' is not assignable to parameter of type 'never'.
