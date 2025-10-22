# TypeScript Advanced Type Operators and Keywords

## 1. `typeof`

- **Purpose:** Extracts the type of a variable or property.
- **Usage:** Useful for reusing the type of an existing value.

```typescript
const username = "Alice";
type Username = typeof username; // string
```

---

## 2. `keyof`

- **Purpose:** Produces a union of all property names (keys) of a type.
- **Usage:** Useful for creating generic utilities or restricting values to valid property names.

```typescript
type User = { name: string; age: number };
type UserKeys = keyof User; // "name" | "age"
```

---

## 3. `extends`

- **Purpose:**
  - In types: Checks if a type is assignable to another (conditional types).
  - In classes/interfaces: Inheritance.

```typescript
// Conditional type
type IsString<T> = T extends string ? true : false;
type A = IsString<string>; // true
type B = IsString<number>; // false

// Interface extension
interface Animal { name: string; }
interface Dog extends Animal { breed: string; } // { name: string; breed: string }
```

---

## 4. `readonly`

- **Purpose:** Makes properties immutable (cannot be reassigned).

```typescript
class User {
  readonly id: number;
  name: string;
  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}
const user = new User(1, "Alice");
user.name = "Bob"; // OK
user.id = 2; // Error: Cannot assign to 'id' because it is a read-only property.
```

---

## 5. `satisfies`

- **Purpose:** Ensures a value matches a type, but preserves the most specific type for inference.
- **Usage:** Useful for validating object shapes without losing literal types.

```typescript
const settings = {
  theme: "dark",
  notifications: true,
} satisfies { theme: "dark" | "light"; notifications: boolean };
// TypeScript checks the shape, but 'settings.theme' is still "dark" (not just string)
```

---

## 6. `infer`

- **Purpose:** Used in conditional types to capture and name a type within a type expression.
- **Usage:** Enables advanced type manipulation and extraction.

```typescript
type Item<T> = T extends (infer U)[] ? U : never;
type A = Item<string[]>; // string
```

---

## 7. `is`

- **Purpose:** Used in function return types to define custom type guards.
- **Usage:** Helps TypeScript narrow types in control flow.

```typescript
function isString(value: unknown): value is string {
  return typeof value === "string";
}

const val: unknown = "hello";
if (isString(val)) {
  // val is now string
}
```

---

## 8. `as`

- **Purpose:** Type assertion operator. Tells TypeScript to treat a value as a specific type.
- **Usage:** Use with caution; does not perform runtime checks.

```typescript
const input = document.getElementById("my-input") as HTMLInputElement;
input.value = "42";
```
