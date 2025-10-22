# TypeScript Installation and Configuration

## Installing TypeScript

```bash
npm install -g typescript
```

Or locally in a project:

```bash
npm install --save-dev typescript
```

## Project Initialization

```bash
tsc --init
```

Creates a `tsconfig.json` file to configure the compiler.

## tsconfig.json Configuration

- `target`: JS version output (e.g., ES6)
- `module`: module type (e.g., commonjs, esnext)
- `strict`: enables strict typing
- `include`/`exclude`: files to compile (e.g., config files)

## Additional Tools

- **ESLint**: code rule checking
- **Prettier**: automatic formatting
- **TypeScript ESLint**: TS-specific linting
- **Jest/Vitest**: unit testing

## IDE Integration

- VS Code extensions: TypeScript, ESLint, Prettier
- Auto-completion, real-time type checking
- Integrated debugging

---

## Recommended VS Code Extensions for TypeScript

- [TypeScript Next (ms-vscode.vscode-typescript-next)](https://marketplace.visualstudio.com/items?itemName=ms-vscode.vscode-typescript-next):
  Get the latest TypeScript features and bug fixes before they are released in stable VS Code.
- [Pretty TypeScript Errors (yoavbls.pretty-ts-errors)](https://marketplace.visualstudio.com/items?itemName=yoavbls.pretty-ts-errors):
  Makes TypeScript error messages more readable and helpful in the editor.
