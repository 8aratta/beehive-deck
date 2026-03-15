# 🏗️ Architecture

How the package is put together — file layout, data flow, build output, and the decisions behind the design.

---

## Package Layout

```
@8aratta/beehive-deck
├── src/
│   ├── index.ts                        ← public exports (component + types)
│   ├── types.ts                        ← everything you import when you use TypeScript
│   ├── components/
│   │   ├── BeehiveDeck.tsx             ← the main grid orchestrator
│   │   └── HexagonItem.tsx             ← one flippable hexagon card
│   └── utils/
│       ├── hexLayout.ts                ← pure honeycomb layout algorithm
│       └── injectStyles.ts             ← auto-injects structural CSS on first mount
└── dist/                               ← what ships in the npm tarball
    ├── beehive-deck.es.js              ← ES module (tree-shakeable)
    ├── beehive-deck.cjs.js             ← CommonJS for older toolchains
    └── **/*.d.ts                       ← type declarations, mirrored directory structure
```

---

## Data Flow

A mental model for tracing props through the component tree:

```
BeehiveDeckProps
        │
        ▼
   BeehiveDeck
   ├── injectStructuralStyles  → one-time <style> tag injection on first mount
   ├── theme resolution        → 'light' | 'dark' via prop or matchMedia
   ├── responsive breakpoints  → adjusts maxWidth / hexSize based on viewport
   ├── computeHexPositions     → pure layout algorithm → positions[], containerWidth, containerHeight
   │
   └── renders:
       └── [data-beehive-deck]     (relative container with computed dimensions)
           └── [data-beehive-hex] × N     (absolute-positioned hex cells)
               └── HexagonItem
                   ├── [data-beehive-hex-link]     (interactive flip target)
                   │   └── [data-beehive-hex-inner]     (3D preserve-3d container)
                   │       ├── [data-beehive-hex-face="front"]
                   │       │   └── renderFront(item) or default logo
                   │       └── [data-beehive-hex-face="back"]
                   │           └── renderBack(item) or default text
```

---

## Build Output

| File | Format | Notes |
|------|--------|-------|
| `beehive-deck.es.js` | ESM | Tree-shakeable. Use this one. |
| `beehive-deck.cjs.js` | CJS | For Node and older toolchains |
| `index.d.ts` | Types | Re-exports everything |
| `types.d.ts` | Types | `HexagonData`, `BeehiveDeckProps`, `HexagonItemProps` |
| `components/BeehiveDeck.d.ts` | Types | Main component signature |
| `components/HexagonItem.d.ts` | Types | Individual hex card signature |
| `utils/hexLayout.d.ts` | Types | Layout function signature |
| `utils/injectStyles.d.ts` | Types | Style injection function |

No CSS file is emitted. Structural and default visual styles are injected at runtime by `injectStyles.ts`.

**Peer deps** (not bundled — you bring these): `react >=17`, `react-dom >=17`.
**Zero runtime dependencies** — no external CSS, no utility libs, nothing extra.

---

## Public API

Everything that ships in `src/index.ts`:

```ts
// Components
export { default as BeehiveDeck } from './components/BeehiveDeck';
export { default as HexagonItem } from './components/HexagonItem';

// Types
export type { BeehiveDeckProps, HexagonData, HexagonItemProps } from './types';
```

Internal modules (`hexLayout`, `injectStyles`) aren't in the barrel export but their `.d.ts` files are in `dist/` if you need them for something exotic.

---

## Design Decisions

| Decision | Why |
|----------|-----|
| `renderFront` / `renderBack` props instead of fixed content | Consumers choose what goes inside each hexagon — logos, icons, text, links, anything. |
| `theme` prop + `prefers-color-scheme` fallback | Component works standalone without a global theme context. |
| `position: absolute` hex layout | Precise pixel positioning for the honeycomb pattern. No CSS grid hacks. |
| Zero CSS file — styles auto-injected at runtime | No stylesheet import needed. `injectStructuralStyles()` writes one `<style>` tag to `<head>` on first mount; idempotent. Consumers style on top with `data-*` selectors. |
| All selectors use `data-*` attributes | No CSS modules, no BEM classes — clean attribute selectors that are easy to target from any styling approach. |
| Built-in responsive breakpoints | Works on mobile without any consumer configuration. `maxWidth` and `hexSize` adapt automatically. |
| Vite library mode + vite-plugin-dts | Fast builds, accurate generated types, zero manual type wrangling. |
