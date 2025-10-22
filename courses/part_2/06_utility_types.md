# TypeScript Utility Types

For more details, see the official documentation: [TypeScript Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)

This document introduces the most common TypeScript utility types: `Partial`, `Required`, `Pick`, `Omit`, and `Record`. These built-in types help you transform and compose types for safer, more expressive code.

---

## 1. `Partial<T>`

- **Purpose:** Makes all properties of type `T` optional.
- **Use case:** When you want to update or construct objects with only a subset of properties.

```typescript
type User = { id: number; name: string; email: string };
const update: Partial<User> = { name: "Bob" }; // Only 'name' is defined here
```

---

## 2. `Required<T>`

- **Purpose:** Makes all properties of type `T` required (removes optionality).
- **Use case:** When you want to ensure all properties are present.

```typescript
type User = { id: number; name?: string };
const user: Required<User> = { id: 1, name: "Alice" }; // 'name' must be present
```

---

## 3. `Pick<T, K>`

- **Purpose:** Creates a type by picking a set of properties `K` from type `T`.
- **Use case:** When you only need a subset of an object's properties.

```typescript
type User = { id: number; name: string; email: string };
type UserPreview = Pick<User, "id" | "name">;
const preview: UserPreview = { id: 1, name: "Alice" };
```

---

## 4. `Omit<T, K>`

- **Purpose:** Creates a type by omitting a set of properties `K` from type `T`.
- **Use case:** When you want all properties except a few.

```typescript
type User = { id: number; name: string; email: string };
type UserWithoutEmail = Omit<User, "email">;
const user: UserWithoutEmail = { id: 1, name: "Bob" };
```

---

## 5. `Record<K, T>`

- **Purpose:** Constructs a type with keys `K` and values of type `T`.
- **Use case:** When you want to type an object with known keys and value types.

```typescript
type Status = "success" | "error" | "loading";
type StatusMessages = Record<Status, string>;
const messages: StatusMessages = {
  success: "Operation completed",
  error: "Something went wrong",
  loading: "Loading..."
};
```

---

## 6. `Promise<T>`

- **Purpose:** Represents the result of an asynchronous operation that will eventually resolve to a value of type `T`.
- **Use case:** Used for async/await, chaining asynchronous operations, and typing functions that return promises.

```typescript
function fetchUser(): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id: 1, name: "Alice" });
}
// The resolved value will be { id: number; name: string }
```

---

## 7. `Awaited<T>`

- **Purpose:** Extracts the resolved type from a Promise or a value that can be awaited.
- **Use case:** When you want to get the type that a Promise resolves to, especially useful with async/await and generic async functions.

```typescript
type Response = Promise<{ data: string }>;
type Resolved = Awaited<Response>; // { data: string }

async function fetchData(): Promise<number> {
  return 42;
}
type DataType = Awaited<ReturnType<typeof fetchData>>; // number
```

---

## 8. `Readonly<T>`

- **Purpose:** Makes all properties of type `T` immutable (read-only).
- **Use case:** When you want to prevent modification of an object after creation.

```typescript
type User = { id: number; name: string };
const user: Readonly<User> = { id: 1, name: "Alice" };
// user.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.
```

---

## 9. `ReturnType<T>`

- **Purpose:** Gets the return type of a function type `T`.
- **Use case:** When you want to infer the return type of a function.

```typescript
function greet(name: string) { return `Hello, ${name}`; }
type GreetReturn = ReturnType<typeof greet>; // string
```
