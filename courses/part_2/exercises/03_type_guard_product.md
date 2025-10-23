# Exercise 3: Product Type Guard

**Course topics tested:** Discriminated unions, type guards, conditional return types

## Context

You are building a product catalog for an e-commerce site. Each product is either a physical or a digital product, with different fields.

## Instruction

1. Define a discriminated union type `Product` with two variants:
    - PhysicalProduct: `{ type: 'physical', id: string, weightKg: number }`
    - DigitalProduct: `{ type: 'digital', id: string, downloadUrl: string }`

2. Write a type guard function `isPhysicalProduct` that checks if an unknown value is a `PhysicalProduct`.

3. Write a type guard function `isDigitalProduct` that checks if an unknown value is a `DigitalProduct`.

4. Write a function `processProduct<T extends Product>(product: T)` that returns:
    - For PhysicalProduct: `{ shipping: true, weightKg: number }`
    - For DigitalProduct: `{ download: string }`
 The return type must be strictly derived from the input type (no `any`).

5. Give one example of each variant (as untyped objects), show how to validate and process them, and show the inferred result type in a comment.
