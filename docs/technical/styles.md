# 🎨 Styles

No CSS file. No stylesheet import. The component ships zero CSS at build time and takes care of its own structural and default visual styles automatically.

---

## How It Works

`BeehiveDeck` calls `injectStructuralStyles()` in a one-time `useEffect` on first mount. That function writes a single `<style data-beehive-deck-styles>` tag into `<head>`. It's idempotent — if the tag already exists (e.g. HMR re-mount, multiple grid instances) it's a no-op.

**Source:** `src/utils/injectStyles.ts`

---

## What Gets Injected

The injected stylesheet covers structural layout, hexagon shape, 3D flip mechanics, interaction states, entry animation, and default visual styling.

### Grid container

```css
[data-beehive-deck] {
    position: relative;
    margin: 0 auto;
    font-family: inherit;
    list-style-type: none;
    padding: 0;
    padding-bottom: 2rem;
}
```

### Hex wrapper

```css
[data-beehive-hex] {
    position: absolute;
}
```

### Interactive hex area

```css
[data-beehive-hex-link] {
    display: block;
    width: 100%;
    height: 100%;
    text-align: center;
    position: relative;
    cursor: pointer;
    perspective: 1000px;
    animation: beehive-deck-scale-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    opacity: 0;
    transform-origin: center;
}
```

### Hexagon clip-path (background tint)

```css
[data-beehive-hex-link]::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: #ffffff0a;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    transition: background-color 0.3s ease;
    z-index: -1;
}
```

With theme and hover variants:

```css
[data-beehive-deck][data-theme="light"] [data-beehive-hex-link]::after { background-color: #0000000a; }
[data-beehive-hex-link]:hover::after { background-color: #ffffff1a; }
[data-beehive-deck][data-theme="light"] [data-beehive-hex-link]:hover::after { background-color: #0000001a; }
```

### 3D flip container

```css
[data-beehive-hex-inner] {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1);
    transform-style: preserve-3d;
}

[data-beehive-hex-link]:hover [data-beehive-hex-inner] { transform: scale(1.05); }
[data-beehive-hex-link][data-flipped="true"] [data-beehive-hex-inner] { transform: rotateY(180deg); }
[data-beehive-hex-link][data-flipped="true"]:hover [data-beehive-hex-inner] { transform: rotateY(180deg) scale(1.05); }
```

### Face styles (both sides)

```css
[data-beehive-hex-face] {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 10%;
    box-sizing: border-box;
}

[data-beehive-hex-face="front"] { transform: rotateY(0deg); z-index: 2; }
[data-beehive-hex-face="back"]  { transform: rotateY(180deg); background: #2a2a2a; color: #fff; }

[data-beehive-deck][data-theme="light"] [data-beehive-hex-face="back"] { background: #e0e0e0; color: #111; }
```

### Default content styling

```css
/* Logo */
[data-beehive-hex-logo] {
    width: 50%;
    height: 50%;
    object-fit: contain;
    filter: drop-shadow(0 2px 5px rgba(0,0,0,0.5));
}

/* Back face text */
[data-beehive-hex-text]    { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
[data-beehive-hex-text] h4 { margin: 0; font-size: clamp(0.7rem, 1.2vw, 1.1rem); font-weight: 600; }
[data-beehive-hex-text] p  { margin: 0; font-size: clamp(0.6rem, 1vw, 0.85rem); color: #a0a0a0; }

[data-beehive-deck][data-theme="light"] [data-beehive-hex-text] p { color: #555; }
```

### Entry animation keyframe

```css
@keyframes beehive-deck-scale-in {
    from { opacity: 0; transform: scale(0.5); }
    to   { opacity: 1; transform: scale(1);   }
}
```

---

## What Stays Inline

Anything that needs to update per-item lives as inline styles on the React elements — not in the injected sheet. These are **not** yours to override; JS owns them.

| Property | Set on | Updated by |
|----------|--------|-----------|
| `width`, `height` | `[data-beehive-deck]` | JS (computed container dimensions) |
| `left`, `top`, `width`, `height` | `[data-beehive-hex]` | JS (computed hex positions) |
| `animationDelay` | `[data-beehive-hex-link]` | JS (staggered entry: `index × 50ms`) |

---

## Selector Reference

Everything exposed for consumer CSS. See [user/styling.md](../user/styling.md) for usage examples.

### Attribute selectors

| Selector | What it targets |
|----------|----------------|
| `[data-beehive-deck]` | Root grid container |
| `[data-beehive-deck][data-theme="dark"]` | Grid in dark mode |
| `[data-beehive-deck][data-theme="light"]` | Grid in light mode |
| `[data-beehive-hex]` | Hex wrapper (position cell) |
| `[data-beehive-hex-link]` | Interactive hex area |
| `[data-beehive-hex-link][data-flipped="true"]` | Flipped hex |
| `[data-beehive-hex-link][data-flipped="false"]` | Unflipped hex |
| `[data-beehive-hex-inner]` | 3D transform container |
| `[data-beehive-hex-face]` | Both hex faces |
| `[data-beehive-hex-face="front"]` | Front face |
| `[data-beehive-hex-face="back"]` | Back face |
| `[data-beehive-hex-logo]` | Default logo image |
| `[data-beehive-hex-text]` | Default back-face text container |
| `[data-beehive-hex-text] h4` | Title text |
| `[data-beehive-hex-text] p` | Description text |
