# Unions, Intersections, and Type Aliases in TypeScript

## Union Types

A union type allows a variable to be one of several types. Use the `|` operator.

```typescript
// Example: Union of string or number
let value: string | number;
value = "hello";
value = 42;

// Union in type alias
type Status = "active" | "inactive" | "pending";
let userStatus: Status = "active";
```

## Intersection Types

An intersection type combines multiple types into one. Use the `&` operator.

```typescript
// Example: Intersection of two type aliases
type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

// Person & Employee must have both properties
const worker: Person & Employee = {
  name: "Alice",
  employeeId: 123
};
```

## Type Aliases

A type alias gives a name to any type (primitive, union, intersection, object, etc.). Use the `type` keyword.

```typescript
// Alias for a primitive
type Age = number;
const myAge: Age = 30;

// Alias for an object
type Point = { x: number; y: number };
const p: Point = { x: 10, y: 20 };

// Alias for a union
type Result = "success" | "error";
let r: Result = "success";

// Alias for an intersection
type User = {
  name: string;
} & {
  employeeId: number;
};
const u: User = { name: "Bob", employeeId: 456 };
```

---

## Summary

- **Union types** (`|`): a value can be one of several types.
- **Intersection types** (`&`): a value must satisfy all combined types.
- **Type aliases**: create reusable, readable type names for any type.
