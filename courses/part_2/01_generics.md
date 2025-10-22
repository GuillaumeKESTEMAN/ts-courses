# TypeScript Generics (Functions, Classes, Interfaces)

Generics allow you to write flexible, reusable, and type-safe code by parameterizing types. They are a core feature of TypeScript for building libraries, APIs, and robust applications.

---

## What is a Generic?

A generic is a type variable (often named `T`, `U`, `V`, etc.) that acts as a placeholder for a type to be specified later.

**Syntax:**

```typescript
type ObjectWithValue<T> = { value: T };
```

---

## Generic Functions

You can write functions that work with any type, while preserving type safety.

```typescript
function findByIndex<T>(arg: T[], index: number): T {
  return arg[index];
}

const a = findByIndex(["a", "b", "c"], 2); // "c"
const a = findByIndex<string>(["a", "b", "c"], 2); // "c"
```

You can also use multiple type parameters:

```typescript
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}
const result = pair("age", 30); // [string, number]
```

---

## Generic Interfaces

Interfaces can be generic, allowing you to define reusable contracts for different types.

```typescript
interface Repository<T> {
  getAll(): T[];
  add(item: T): void;
}

const stringRepo: Repository<string> = {
  getAll: () => ["a", "b"],
  add: (item) => {/* ... */}
};
```

---

## Generic Classes

Classes can also be generic, enabling you to create flexible data structures.

```typescript
class Stack<T> {
  private items: T[] = [];
  push(item: T) {
    this.items.push(item);
  }
  pop(): T | undefined {
    return this.items.pop();
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
const n = numberStack.pop(); // n: number | undefined
```

---

## Default Generic Parameters

You can provide default types for generics.

```typescript
type Response<T = string> = {
  data: T;
};

const r: Response = { data: "ok" }; // T is string by default
```
