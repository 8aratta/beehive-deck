# 🚀 Getting Started

A responsive honeycomb hexagon grid with flippable cards — up and running in under 5 minutes.

---

## What You Need

React 17 or later. That's it. No extra CSS libraries, no peer deps beyond React.

```bash
npm install @8aratta/beehive-deck
```

No stylesheet import needed. The component automatically injects its own structural and default visual styles the first time it mounts — hexagon clip-paths, flip transforms, hover states, entry animation, the lot. Just import the component and go.

---

## Quick Start

### 1. Define your data

```tsx
const items = [
  { id: 'react', title: 'React', description: '4 Years Exp.', logoUrl: '/logos/react.svg' },
  { id: 'typescript', title: 'TypeScript', description: '3 Years Exp.', logoUrl: '/logos/ts.svg' },
  { id: 'node', title: 'Node.js', description: '4 Years Exp.', logoUrl: '/logos/node.svg' },
  { id: 'docker', title: 'Docker', description: '2 Years Exp.', logoUrl: '/logos/docker.svg' },
];
```

Each item needs an `id` (unique key), `title`, `description`, and `logoUrl`. The default rendering shows the logo on the front face and the title + description on the back face when flipped.

### 2. Drop it in

```tsx
import { BeehiveDeck } from '@8aratta/beehive-deck';

export default function Skills() {
  return (
    <section>
      <h2>Tech Stack</h2>
      <BeehiveDeck items={items} />
    </section>
  );
}
```

That's it. The component renders a centred honeycomb grid. Click or press Enter on any hexagon to flip it.

---

## With Theme Support

If your app tracks a light/dark theme, pass it down:

```tsx
<BeehiveDeck items={items} theme={theme} />
```

Without the `theme` prop the component auto-detects the OS `prefers-color-scheme` and updates live if the user switches.

---

## Controlling Grid Size

```tsx
<BeehiveDeck
  items={items}
  maxWidth={4}    // max hexagons per row (default: 5)
  hexSize={80}    // hex radius in pixels (default: 65)
/>
```

The grid automatically adapts to smaller viewports — fewer columns and smaller hexes on mobile.

---

## Custom Faces

Override what's rendered inside each hexagon with `renderFront` and `renderBack`:

```tsx
<BeehiveDeck
  items={items}
  renderFront={(item) => (
    <div style={{ fontSize: '2rem' }}>🔷</div>
  )}
  renderBack={(item) => (
    <div>
      <strong>{item.title}</strong>
      <em>{item.description}</em>
    </div>
  )}
/>
```

---

## What's Next

- [usage.md](usage.md) — every prop, the data model, and responsive behaviour
- [styling.md](styling.md) — how to style the hexagons your way
- [examples.md](examples.md) — ready-to-paste snippets for common setups
