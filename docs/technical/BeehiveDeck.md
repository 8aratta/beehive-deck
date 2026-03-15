# 🎯 BeehiveDeck

The root component and grid orchestrator. It handles theming, responsive breakpoints, layout computation, style injection, and renders the hex grid.

**Source:** `src/components/BeehiveDeck.tsx`

---

## What It Does

1. Resolves the effective theme (`light` or `dark`) from the `theme` prop or the OS `prefers-color-scheme` media query — and watches for live system changes
2. Injects structural CSS defaults into `<head>` on first mount via `injectStructuralStyles()`
3. Adjusts `maxWidth` and `hexSize` at responsive breakpoints (< 600px, < 900px)
4. Computes absolute pixel positions for every hex using `computeHexPositions()`
5. Renders a `[data-beehive-deck]` container with computed dimensions containing one `HexagonItem` per data item

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `HexagonData[]` | **required** | Array of hexagon data objects |
| `maxWidth` | `number` | `5` | Maximum hexagons per row |
| `hexSize` | `number` | `65` | Hex radius in pixels |
| `theme` | `'light' \| 'dark'` | OS preference | Override the colour scheme |
| `renderFront` | `(item: HexagonData) => ReactNode` | — | Custom front face content |
| `renderBack` | `(item: HexagonData) => ReactNode` | — | Custom back face content |

---

## Responsive Breakpoints

The component listens to `window.resize` and overrides props at these thresholds:

| Viewport width | Effective `maxWidth` | Effective `hexSize` |
|---------------|---------------------|---------------------|
| ≥ 900px | prop value (default 5) | prop value (default 65) |
| 600–899px | 4 | 55 |
| < 600px | 3 | 45 |

The listener fires `handleResize` immediately on mount and again on every resize event. Cleanup removes the listener on unmount.

---

## Theme Resolution

```
theme prop provided?
    ├── yes → use it directly
    └── no  → matchMedia('(prefers-color-scheme: dark)')
              ├── matches → 'dark'
              └── no      → 'light'
              └── watches for 'change' events → updates live
```

The resolved theme is set as `data-theme="light|dark"` on the root `[data-beehive-deck]` element. All theme-dependent CSS selectors use this attribute.

---

## HexagonItem

The individual hexagon card. Stateful — tracks its own flip state.

**Source:** `src/components/HexagonItem.tsx`

### Props

| Prop | Type | Description |
|------|------|-------------|
| `item` | `HexagonData` | The data for this hexagon |
| `index` | `number` | Position in the grid (used for staggered `animationDelay`) |
| `renderFront` | `(item: HexagonData) => ReactNode` | Custom front face (from parent) |
| `renderBack` | `(item: HexagonData) => ReactNode` | Custom back face (from parent) |

### Interaction

- **Click** or **Enter key** toggles `isFlipped` state
- Exposed as `role="button"` with `tabIndex={0}` for keyboard accessibility
- `aria-pressed` reflects the flip state
- `aria-label` is `"{title}, click to see details"`

### Default Rendering

When no custom render functions are provided:

- **Front:** `<img>` with `data-beehive-hex-logo` showing `logoUrl`
- **Back:** `<div data-beehive-hex-text>` with `<h4>{title}</h4>` and `<p>{description}</p>`

### 3D Flip Mechanism

The flip is a pure CSS 3D transform:

```
[data-beehive-hex-link]           → perspective: 1000px
  [data-beehive-hex-inner]        → transform-style: preserve-3d
    [data-beehive-hex-face="front"] → rotateY(0deg),   backface-visibility: hidden
    [data-beehive-hex-face="back"]  → rotateY(180deg), backface-visibility: hidden

When data-flipped="true":
  [data-beehive-hex-inner]        → transform: rotateY(180deg)
```

The transition is `0.6s cubic-bezier(0.4, 0.0, 0.2, 1)` — a smooth ease that feels physical.

---

## Entry Animation

Each hex enters with a `beehive-deck-scale-in` keyframe animation:

```
from { opacity: 0; transform: scale(0.5); }
to   { opacity: 1; transform: scale(1);   }
```

Duration: `0.5s` with a spring-like `cubic-bezier(0.175, 0.885, 0.32, 1.275)`.
Stagger: each item's `animationDelay` is `index × 50ms`, creating a wave effect.
