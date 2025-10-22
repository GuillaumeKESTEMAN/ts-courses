# TypeScript Recursive Types

Recursive types allow you to define types that refer to themselves, enabling you to model complex, nested, or tree-like data structures. This is especially useful for representing JSON, trees, linked lists, and more.

---

## What is a Recursive Type?

A recursive type is a type alias or interface that references itself in its definition.

---

## Example: File System (Folders and Files)

```typescript
type FileSystemNode =
  | { type: "file"; name: string; size: number }
  | { type: "folder"; name: string; children: FileSystemNode[] };

const myDrive: FileSystemNode = {
  type: "folder",
  name: "root",
  children: [
    { type: "file", name: "readme.md", size: 1024 },
    {
      type: "folder",
      name: "src",
      children: [
        { type: "file", name: "index.ts", size: 2048 }
      ]
    }
  ]
};
```

---

## Example: Organization Chart (Org Chart)

```typescript
type Employee = {
  name: string;
  title: string;
  reports?: Employee[];
};

const ceo: Employee = {
  name: "Dana",
  title: "CEO",
  reports: [
    {
      name: "Eli",
      title: "CTO",
      reports: [
        { name: "Fay", title: "Dev" },
        { name: "Gus", title: "DevOps" }
      ]
    },
    { name: "Hana", title: "CFO" }
  ]
};
```

---

## Example: Breadcrumb Navigation (Web UI)

```typescript
type Breadcrumb = {
  label: string;
  href: string;
  next?: Breadcrumb;
};

const nav: Breadcrumb = {
  label: "Home",
  href: "/",
  next: {
    label: "Products",
    href: "/products",
    next: {
      label: "Laptops",
      href: "/products/laptops"
    }
  }
};
```
