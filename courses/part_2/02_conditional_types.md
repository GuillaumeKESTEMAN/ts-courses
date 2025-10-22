# TypeScript Conditional Types

Conditional types allow you to express logic at the type level, enabling powerful type transformations and constraints. They are a key feature for building advanced, reusable, and type-safe utilities in TypeScript.

---

## What is a Conditional Type?

A conditional type uses the syntax:

```typescript
type Result = A extends B ? X : Y;
```

- If type `A` is assignable to type `B`, then `Result` is type `X`; otherwise, it is type `Y`.

---

## Basic Example

```typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<string>; // true
type B = IsString<number>; // false
```

---

## Distributive Conditional Types

When a conditional type acts on a union type, it is applied to each member of the union individually (distributive behavior).

```typescript
type ToArray<T> = T extends unknown ? T[] : never;
type A = ToArray<string | number>; // string[] | number[]
```

---

## Using Conditional Types for Type Filtering

```typescript
type ExcludeString<T> = T extends string ? never : T;
type A = ExcludeString<string | number | boolean>; // number | boolean
```
