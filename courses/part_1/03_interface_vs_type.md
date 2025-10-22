# Differences Between `interface` and `type` in TypeScript

## Overview

TypeScript provides two main ways to describe the shape of data: `interface` and `type`. While they are often interchangeable, there are important differences and best practices for each.

---

## 1. `interface`

- Used to describe the structure of objects and classes.
- Supports extension (`extends`) and implementation (`implements`).
- ⚠️ Allows declaration merging (interfaces with the same name are merged).

Preferred for public APIs, object shapes, and class contracts.

### Example

```typescript
interface User {
  name: string;
  age: number;
}

interface Admin extends User {
  role: string;
}

const admin: Admin = {
  name: "Alice",
  age: 30,
  role: "superadmin"
};
```

---

## 2. `type`

- Can describe any type: primitives, unions, intersections, tuples, etc.
- Does not support declaration merging.

Useful for creating complex type aliases and advanced type manipulations.

### Example

```typescript
type User = {
  name: string;
  age: number;
};

type Admin = User & { role: string };

type Status = "active" | "inactive" | "pending";

type Point = [number, number]; // tuple

const status: Status = "active";
const point: Point = [10, 20];
```

---

## Which Should You Use?

Both `interface` and `type` are powerful tools in TypeScript, and in many cases, you can use either to achieve similar results. Interfaces are often preferred for object and class structures, especially when you want to take advantage of extension and declaration merging. Types are more flexible for advanced type manipulations, unions, intersections, and non-object shapes.

In practice, it's common to use both together in a codebase. Choose the one that best fits your use case and coding style. The most important is consistency and clarity for your team.

---

## Example: Combining Both

```typescript
interface User {
  name: string;
  age: number;
}

type UserWithStatus = User & { status: "active" | "inactive" };

const user: UserWithStatus = {
  name: "Bob",
  age: 25,
  status: "active"
};
```
