# TypeScript Template Literal Types

Template literal types allow you to create new string types by combining unions, string literals, and type expressions using a syntax similar to JavaScript's template literals. This feature enables powerful, type-safe string manipulation at the type level.

---

## What is a Template Literal Type?

A template literal type uses backticks and `${}` placeholders to build new string types from existing types.

**Syntax:**

```typescript
type NewType = `${TypeA}${TypeB}`;
```

---

## Basic Example

```typescript
type Color = "red" | "blue";
type Shade = "light" | "dark";
type ColoredShade = `${Shade}-${Color}`;
// "light-red" | "light-blue" | "dark-red" | "dark-blue"
```

---

## Use Cases

### 1. Enforcing String Patterns

```typescript
type HexDigit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "A" | "B" | "C" | "D" | "E" | "F";
type HexColor = `#${HexDigit}${HexDigit}${HexDigit}${HexDigit}${HexDigit}${HexDigit}`;
// Example: "#FFA07A"
```

### 2. CSS Margin and Padding Properties

```typescript
type Direction = "top" | "right" | "bottom" | "left";
type Spacing = "margin" | "padding";
type Unit = `${number}px` | `${number}%` | `${number}rem`;

type SpacingProperty = `${Spacing}-${Direction}`;
// "margin-top" | "margin-right" | ... | "padding-left"

type CSSRule = {
  [K in SpacingProperty]?: Unit;
};

const example: CSSRule = {
  "margin-right": "10px",
  "padding-top": "3rem"
};
```

---

## Advanced: Inference with Template Literals

You can use template literal types with `infer` in conditional types to extract parts of a string.

```typescript
type GetLang<T> = T extends `${string}_${infer L}` ? L : never;
type Lang1 = GetLang<"title_en">; // "en"
type Lang2 = GetLang<"description_fr">; // "fr"
```
