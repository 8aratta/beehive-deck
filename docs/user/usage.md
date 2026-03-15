# ⚙️ Usage

Everything you need to configure the grid — data model, props, responsive behaviour, and custom rendering.

---

## Data Model

Each hexagon is defined by a `HexagonData` object:

```ts
interface HexagonData {
  id: string;          // unique key for React
  title: string;       // displayed on the back face (default rendering)
  description: string; // displayed below the title on the back face
  logoUrl: string;     // image shown on the front face (default rendering)
}
```

---

## All Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `HexagonData[]` | **required** | Array of hexagon data objects |
| `maxWidth` | `number` | `5` | Maximum hexagons per row at full viewport width |
| `hexSize` | `number` | `65` | Hex radius in pixels — controls overall cell size |
| `theme` | `'light' \| 'dark'` | OS preference | Override the color theme |
| `renderFront` | `(item: HexagonData) => ReactNode` | — | Custom front face content |
| `renderBack` | `(item: HexagonData) => ReactNode` | — | Custom back face content |

---

## Theming

`prefers-color-scheme` is detected automatically and updates live if the user switches their system theme. Override it whenever you need to with the `theme` prop:

```tsx
<BeehiveDeck items={items} theme="dark" />
<BeehiveDeck items={items} theme="light" />
```

This sets a `data-theme` attribute on the root `[data-beehive-deck]` element. Target it from your own stylesheet to apply theme-specific overrides:

```css
[data-beehive-deck][data-theme="dark"]  [data-beehive-hex-face="back"] { background: #1a1a2e; }
[data-beehive-deck][data-theme="light"] [data-beehive-hex-face="back"] { background: #f0f0f0; }
```

For more styling options — see [styling.md](styling.md).

---

## Responsive Behaviour

The component has built-in responsive breakpoints:

| Viewport width | `maxWidth` | `hexSize` |
|---------------|------------|-----------|
| ≥ 900px | Your `maxWidth` prop (default 5) | Your `hexSize` prop (default 65) |
| 600–899px | 4 | 55 |
| < 600px | 3 | 45 |

These kick in automatically. No media queries needed on your side.

---

## Custom Rendering

### renderFront / renderBack

By default, the front face shows `logoUrl` as an image, and the back face shows `title` + `description`. Override either or both:

```tsx
<BeehiveDeck
  items={items}
  renderFront={(item) => (
    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
      {item.title.charAt(0)}
    </div>
  )}
  renderBack={(item) => (
    <div>
      <h3>{item.title}</h3>
      <span>{item.description}</span>
      <a href={`/skills/${item.id}`}>Learn more</a>
    </div>
  )}
/>
```

Your render functions receive the full `HexagonData` object. The hexagon clip-path, flip animation, and hover scale are still handled by the structural styles — you only control the inner content.

---

## The Flip Interaction

Each hexagon is a focusable button with:
- **Click** to flip
- **Enter key** to flip (keyboard accessible)
- `aria-pressed` toggled on each flip
- `aria-label` set to `"{title}, click to see details"`

The flip is a CSS 3D `rotateY(180deg)` transform with `backface-visibility: hidden` on both faces.

---

## Honeycomb Layout

The grid uses a honeycomb algorithm that distributes items in a diamond pattern:

- Rows alternate between wider and narrower to create the beehive offset
- The pattern repeats based on `maxWidth` — a `maxWidth` of 5 produces rows of 3, 4, 5, 4, 3, repeating
- Incomplete rows are centred
- Container dimensions are computed exactly to fit all items with no overflow

The layout is pure math — no CSS grid or flexbox. Each hex is absolutely positioned within the container.

---

## HexagonItem (advanced)

If you need individual hexagons outside the grid, you can import `HexagonItem` directly:

```tsx
import { HexagonItem } from '@8aratta/beehive-deck';

<HexagonItem
  item={{ id: 'solo', title: 'Solo Hex', description: 'Standalone', logoUrl: '/logo.svg' }}
  index={0}
/>
```

Note: `HexagonItem` does not inject styles on its own — it relies on `BeehiveDeck` for that. If you use it standalone, call `injectStructuralStyles()` yourself or ensure a `BeehiveDeck` has mounted at least once.
