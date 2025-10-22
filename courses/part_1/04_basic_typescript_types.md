# Basic TypeScript Types

## String

```typescript
// A sequence of characters
const userName: string = 'Alice';
```

## Number

```typescript
// Numeric values (integers or floats)
const age: number = 30;
```

## BigInt

```typescript
// Arbitrarily large integers
const bigInteger: bigint = 9007199254740993n; // bigint can represent arbitrarily large integers
```

## Number vs BigInt

```typescript
const regularNumber: number = 9007199254740991; // Max safe integer for number
const bigInteger2: bigint = 9007199254740993n;
```

> **Difference:**
>
> - `number` is a floating-point type (IEEE 754), precise up to 2^53-1 for integers (`Number.MAX_SAFE_INTEGER`).
> - `bigint` is a separate type for arbitrarily large integers, denoted with `n` at the end.
> - Operations between `number` and `bigint` are not allowed directly.
> - Example: `const sum = regularNumber + bigInteger2; // Error: Cannot mix BigInt and other types`

## Symbol

```typescript
// Unique and immutable value, often used as object property keys
const uniqueId: symbol = Symbol('id');
const anotherId: symbol = Symbol('id');

console.log(uniqueId === anotherId); // false, each symbol is unique
```

> `symbol` is a primitive type for creating unique identifiers, often used as object property keys to avoid name collisions.

## Boolean

```typescript
// true or false value
const isActive: boolean = true;
```

## Null

```typescript
// Explicitly no value
const nullValue: null = null;
```

> `null` is an explicit assignment to indicate "no value" or "empty".

## Undefined

```typescript
// Value not assigned
const undefinedValue: undefined = undefined;
```

> `undefined` is the default value for uninitialized variables or missing object properties.

## Object

```typescript
// Object with specific property types
type User = {
  name: string;
  age: number;
  isActive: boolean;
};

const user: User = {
  name: 'Bob',
  age: 25,
  isActive: false,
};
```

## Array of Strings

```typescript
// List of strings
const fruits: string[] = ['apple', 'banana', 'orange'];
```

## Typed Function

```typescript
// Function with typed parameter and return value
function logHello(name: string): void {
  console.log(`Hello, ${name}!`);
}
```

## Function with Types for Parameters and Return Value

```typescript
// Arrow function with typed parameters and return value
const sum = (a: number, b: number): number => a + b;
```
