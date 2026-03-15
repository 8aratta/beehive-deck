# 🖌️ Styling

The component ships sensible defaults for both structure and visuals. Structural styles (hexagon shape, 3D flip, layout) are auto-injected at runtime. Visual defaults (background tints, hover glow, back face colours) give you a working look out of the box — override anything you like.

---

## How the defaults work

On first mount, `BeehiveDeck` injects one `<style data-beehive-deck-styles>` tag into `<head>`. This gives you structural layout, hexagon clip-paths, 3D transforms, hover states, entry animation, and default visual styling — without you importing anything. It fires once and is idempotent; multiple grid instances on the same page don't double-inject.

**You don't need to import a stylesheet.** That's it.

---

## What you can target

### Attribute selectors

| Selector | What it targets |
|----------|----------------|
| `[data-beehive-deck]` | Root grid container |
| `[data-beehive-deck][data-theme="dark"]` | Grid in dark mode |
| `[data-beehive-deck][data-theme="light"]` | Grid in light mode |
| `[data-beehive-hex]` | Individual hex wrapper (absolute position cell) |
| `[data-beehive-hex-link]` | Interactive hex area (click target, entry animation) |
| `[data-beehive-hex-link][data-flipped="true"]` | Hex that's currently flipped |
| `[data-beehive-hex-link][data-flipped="false"]` | Hex in its default (front) state |
| `[data-beehive-hex-inner]` | 3D transform container (preserve-3d) |
| `[data-beehive-hex-face]` | Both faces (shared clip-path and layout) |
| `[data-beehive-hex-face="front"]` | Front face only |
| `[data-beehive-hex-face="back"]` | Back face only |
| `[data-beehive-hex-logo]` | Default front-face logo image |
| `[data-beehive-hex-text]` | Default back-face text container |

---

## Don't touch these

The component sets `width`, `height`, `left`, `top` as **inline styles** on each hex wrapper for pixel-precise positioning. These are computed by the layout algorithm — don't try to override them with CSS.

The entry animation (`animationDelay`) is also inline per-item for staggered fade-in.

---

## Examples

### Custom back face colour

```css
[data-beehive-hex-face="back"] {
  background: #1a1a2e;
  color: #e0e0e0;
}
```

### Different back face per theme

```css
[data-beehive-deck][data-theme="dark"] [data-beehive-hex-face="back"] {
  background: #1a1a2e;
  color: #fff;
}

[data-beehive-deck][data-theme="light"] [data-beehive-hex-face="back"] {
  background: #f5f5f5;
  color: #111;
}
```

### Stronger hover effect

```css
[data-beehive-hex-link]:hover [data-beehive-hex-inner] {
  transform: scale(1.12);
}

[data-beehive-hex-link][data-flipped="true"]:hover [data-beehive-hex-inner] {
  transform: rotateY(180deg) scale(1.12);
}
```

### Custom hexagon background tint

```css
[data-beehive-hex-link]::after {
  background-color: rgba(100, 50, 200, 0.15);
}

[data-beehive-hex-link]:hover::after {
  background-color: rgba(100, 50, 200, 0.3);
}
```

### Bigger logos

```css
[data-beehive-hex-logo] {
  width: 65%;
  height: 65%;
}
```

### Custom text styling

```css
[data-beehive-hex-text] h4 {
  font-family: 'Your Font', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

[data-beehive-hex-text] p {
  font-style: italic;
  color: #8a8a8a;
}
```

### Remove the entry animation

```css
[data-beehive-hex-link] {
  animation: none;
  opacity: 1;
}
```

### Slower flip

```css
[data-beehive-hex-inner] {
  transition: transform 1s cubic-bezier(0.4, 0.0, 0.2, 1);
}
```

---

## Scoping to one instance

If you have multiple grids on the page and only want to style one, wrap it and scope:

```tsx
<div className="skills-grid">
  <BeehiveDeck items={items} />
</div>
```

```css
.skills-grid [data-beehive-hex-face="back"] {
  background: #16213e;
  color: #e94560;
}
```
