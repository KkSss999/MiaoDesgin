# VDC conventions

VDC is the Vendlinc design system: tokens, materials and React components. Everything is written in English: code, comments, docs, book text.

Stack: Bun, Vite 8, React 19, Tailwind CSS 4, TypeScript 5.7, oxlint, oxfmt. Behaviour and accessibility come from `radix-ui` (one package: `import { Dialog } from "radix-ui"`) and the libraries already in `package.json` (react-day-picker, cmdk, sonner, vaul, embla-carousel-react, recharts, input-otp, react-resizable-panels, @tanstack/react-table). Do not add dependencies without a reason; do not write your own focus traps, positioning or roving focus when Radix gives one.

Commands: `bun run dev` (book, http://127.0.0.1:5184), `bun run check` (typecheck, oxlint, oxfmt check), `bun run format`. Never use `sleep` in a command; wait on a condition. Search code with `rg`, or the built-in Grep tool if `rg` is not on PATH.

## Design rules (read docs/tokens.md first)

- Use only tokens: `var(--bg-1..5)`, `--ink-1..3`, `--line-1/2`, `--state-*`, `--shade`/`--hilite` channels, `--space-*`, `--radius-1..4`, `--text-*`, `--control-sm/md/lg`, `--shadow-1/2/3/inset`, `--fill-raised`, `--fill-sunken`, `--tint-hover`, `--tint-press`. **No hex colors, no `rgb(<numbers>)`, no hard-coded px for type or spacing.** Use `rgb(var(--shade) / 0.1)` when you need an alpha.
- Size in `rem` through tokens. The root size scales with the window.
- Material: raised things use `vdc-solid-1/2/3` (button/thumb, card, menu/dialog), sunken things (fields, tracks, wells) use `vdc-sunken`. A pressed key sinks: `box-shadow: var(--shadow-inset)` and `translateY(1px)`. Glass (`vdc-glass`) is opt-in for small floating surfaces only.
- Orange (`--bg-5`) never carries text. It is a graphic fill (switch on, progress fill, slider range, checked box) or the focus ring. Text on it is not allowed. Primary actions are solid ink.
- Small radius: `--radius-2` for controls, `--radius-3` for cards and floating surfaces, `--radius-1` for small chips, full round only for switches, radios, avatars and spinners.
- **No motion at all.** No `transition`, no `animation`, no `@keyframes`, no transforms that animate. Motion is added later, one component at a time. Exception: none. (A spinner shows a static ring until motion is designed.)
- Every control has a visible focus state through the global `:focus-visible` ring, keyboard support, and a name for screen readers. Disabled uses `opacity: 0.45`.
- Dark theme comes for free through the tokens. Check both themes in the book.
- RTL: use logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-*`, `text-align: start`) where direction matters.

## Where things go

- Component: `src/components/<group>/<Name>.tsx`. Export from that group's `index.ts` (it already exists with `export {};`; replace it). Types are exported with `export type`.
- Style: `src/styles/components/<group>.css`, inside `@layer components { … }`. Class names are `vdc-<name>` and `vdc-<name>-<part>`; state through `data-*` attributes (`data-state`, `data-size`, `data-variant`, `aria-*`). Do not use Tailwind utilities inside the library source.
- Book page: `book/docs/<group>.tsx` exports a `Doc[]` (see `book/pages/types.ts` and `book/docs/core.tsx` as the model). One Doc per component. `group` is the sidebar section. Each section has a live demo and a short code sample. Add a props table for every public prop. Stateful demos are small components defined in the same file.
- Groups map to workers: `forms-a`, `forms-b`, `nav`, `overlay`, `feedback`, `display`. `core` already holds Button, Input, Segmented, Switch, Status and Card. Own only your group's files. Do not edit `src/index.ts`, `src/styles/index.css`, `book/Preview.tsx`, `package.json` or other groups' files; ask in your final report if you need that.
- `Popover` (src/components/Popover.tsx) is the shared floating surface. Reuse it for pickers.

## Component API style

- Function components, `ref` as a prop (React 19), props extend the native element props, spread `...rest` last on the root. `className` merges with `cx`.
- Composable parts like shadcn: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, … Keep the shadcn names so people can map between the two.
- Controlled and uncontrolled both work where Radix supports it.

## Done means

`bun run check` passes with zero warnings. Every component renders in the book in both themes, and you opened the page at http://127.0.0.1:5184/#/<id> (the server is already running) and checked that it loads without console errors. No hard-coded colors anywhere (`rg "#[0-9a-fA-F]{3,8}\b|rgb\(\d" src` must be empty).
