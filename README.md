# 🐟 Cardume

**English** | [Português](README.pt-BR.md)

A local-first Kanban board built with strict TypeScript and SCSS, with no UI framework. *Cardume* is Portuguese for a school of fish: your cards, swimming in the same direction. The interface is in Portuguese.

## Features
- Three columns: A Fazer (To Do), Em Progresso (In Progress), Concluído (Done)
- Create and delete cards; three priority levels (click the badge to change)
- Native HTML5 drag and drop, including reordering
- Arrow buttons for keyboard and touch users
- Light and dark themes, following your system on first visit
- Data stays in your browser and syncs across tabs

## Getting started
Requires Node.js 20+.

```bash
npm install
npm run dev        # development server
npm run typecheck  # type checking only
npm run build      # production build in dist/
```

## TypeScript highlights
| Technique | Where |
|---|---|
| Union types derived from `as const` data | `types.ts` |
| Branded `CardId` | `types.ts` |
| Discriminated union actions with `never` exhaustiveness check | `types.ts`, `store.ts` |
| Generic, key-typed `localStorage` wrapper | `storage.ts` |
| Type guards validating `unknown` data | `storage.ts` |
| Typed `DragEvent` handlers | `dnd.ts` |
| Generic DOM factory over `HTMLElementTagNameMap` | `ui.ts` |

## SCSS highlights
Theme maps turned into CSS custom properties by a `@mixin`, `@each` loops for priority variants, and BEM states `.card--dragging` and `.column--over`.

## Architecture
```
user event → dispatch(Action) → reducer → save → render
```
Invalid stored data is copied to `cardume:board:backup` instead of being discarded.

## Roadmap
- [ ] Edit card titles
- [ ] Unit tests for the reducer
- [ ] JSON import/export

## License
[MIT](LICENSE)
