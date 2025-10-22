# TypeScript Mapped Types

Mapped types are a powerful feature in TypeScript that allow you to create new types by transforming properties of existing types. They are especially useful for building utility types and for enforcing consistent transformations across object types.

---

## What is a Mapped Type?

A mapped type iterates over the properties of an existing type and applies a transformation to each property.

**Syntax:**

```typescript
type NewType = { [K in Keys]: Type }
```

- `K` is a type variable representing each property key.
- `Keys` is a union of property names (often `keyof SomeType`).
- `Type` is the type you want for each property.

---

## Basic Example

```typescript
type User = {
  id: number;
  name: string;
  email: string;
};

// Make all properties optional
// Equivalent to Partial<User>
type OptionalUser = {
  [K in keyof User]?: User[K];
};
```

---

## Common Use Cases

### 1. Making All Properties Readonly

```typescript
type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};
```

### 2. Remapping Property Types

```typescript
type BooleanFlags<T> = {
  [K in keyof T]: boolean;
};
type OptionsFlags = BooleanFlags<Options>; // { option1: boolean; option2: boolean; option3: boolean }
```

## Advanced: Key Remapping

You can use the `as` keyword to change property names in the resulting type.

```typescript
type PrefixProps<T> = {
  [K in keyof T as `prefix_${string & K}`]: T[K];
};
type PrefixedUser = PrefixProps<User>; // { prefix_id: number; prefix_name: string; prefix_email: string }
```
