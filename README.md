# VDC

Vendlinc Design Components: design tokens, solid and glass materials, and React components.

- `src/` is the library. `@vendlinc/vdc` exports the components, `@vendlinc/vdc/styles.css` exports the tokens and component styles.
- `book/` is the component book (Vite app). It shows every foundation and component, with code.
- `docs/tokens.md` records every design decision for the tokens.

## Commands

```
bun install
bun run dev           # the book at http://127.0.0.1:5184
bun run build         # builds the book into dist/book
bun run check         # typecheck, oxlint, oxfmt --check
bun run format        # oxfmt
```

## Stack

Bun, Vite 8, React 19, Tailwind CSS 4, TypeScript, oxlint and oxfmt.

## Using it

```css
@import "tailwindcss" source(none);
@import "@vendlinc/vdc/styles.css";
@source "<path to @vendlinc/vdc/src>";
```

No component has motion yet. Motion is added per component after the static set is done.
