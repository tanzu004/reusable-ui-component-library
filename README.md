# Reusable UI Component Library

A typed, accessible React component library built with **React**, **TypeScript**, **Tailwind CSS**, **Radix UI**, **Storybook**, and **Vitest**.

## Components
- **Button**: Supports `primary`, `secondary`, `outline`, `ghost`, and `danger` variants, `sm`/`md`/`lg` sizes, and `asChild` composition via `@radix-ui/react-slot`.
- **Input**: Accessible label association (`useId()`), `aria-invalid`, and `aria-describedby` for helper and error messages.
- **Modal**: Built on `@radix-ui/react-dialog` with focus trapping, `Escape` dismissal, and ARIA dialog titles/descriptions.
- **Dropdown**: Built on `@radix-ui/react-dropdown-menu` with keyboard navigation and disabled item support.
- **Table**: Generic typed `Table<T>` with semantic `scope="col"` headers and empty state handling.

## Design Tokens
Shared CSS custom properties and TypeScript token definitions live in `src/styles/tokens.css` and `src/tokens/tokens.ts`.

## Scripts
```bash
npm install
npm test             # Run Vitest + Testing Library suite
npm run build        # Build ESM/CJS bundle and TypeScript declarations
npm run storybook    # Launch Storybook on http://localhost:6006
```
