# 🔧 Utils

Two utility modules — one for layout math, one for runtime style injection.

---

## hexLayout

**Source:** `src/utils/hexLayout.ts`

Pure layout algorithm that computes absolute pixel positions for a honeycomb hexagon grid. No DOM, no React — just math.

### `computeHexPositions(itemCount, maxWidth, hexSize)`

Returns `{ positions, containerWidth, containerHeight }`.

| Parameter | Type | Description |
|-----------|------|-------------|
| `itemCount` | `number` | Total number of hexagons to place |
| `maxWidth` | `number` | Maximum hexagons in the widest row |
| `hexSize` | `number` | Radius of each hexagon in pixels |

| Return | Type | Description |
|--------|------|-------------|
| `positions` | `{ x: number; y: number }[]` | Top-left pixel coordinates for each hex |
| `containerWidth` | `number` | Total width needed to contain all hexes |
| `containerHeight` | `number` | Total height needed to contain all hexes |

### How It Works

The algorithm produces a honeycomb (diamond) pattern:

1. **Row length pattern** — for `maxWidth = 5`, the row lengths cycle: `3, 4, 5, 4, 3, 3, 4, 5, ...`
   - `minWidth = ceil(maxWidth / 2)` → the narrowest row
   - `blockRows = (maxWidth - minWidth) * 2 + 1` → rows before the pattern repeats
   - Each row's length is `maxWidth - |centerBlockRow - blockRow|`

2. **Hex geometry** — each hex is a regular hexagon with flat top/bottom:
   - `hexWidth = √3 × hexSize` (width of one hex cell)
   - `verticalStep = 1.5 × hexSize` (vertical distance between row centres)

3. **Positioning** — items fill rows left-to-right, top-to-bottom:
   - `xOffset` shifts narrower rows toward the centre
   - Incomplete rows are also centred via `startCol`

4. **Container sizing**:
   - `containerWidth = maxWidth × hexWidth`
   - `containerHeight = (rows - 1) × verticalStep + 2 × hexSize`

### Example

For 9 items with `maxWidth = 5`:

```
Row 0 (len 3):     ⬡ ⬡ ⬡
Row 1 (len 4):    ⬡ ⬡ ⬡ ⬡
Row 2 (len 2):      ⬡ ⬡
```

---

## injectStyles

**Source:** `src/utils/injectStyles.ts`

Runtime CSS injection — writes a single `<style>` tag into `<head>` on first call.

### `injectStructuralStyles()`

- Creates a `<style data-beehive-deck-styles>` element
- Sets its `textContent` to the full stylesheet string (defined as a template literal in the module)
- Appends it to `document.head`
- Idempotent — a module-scoped `injected` flag ensures it only runs once
- SSR-safe — early-returns if `document` is `undefined`

### What Gets Injected

The stylesheet covers everything that can't be inline styles — pseudo-elements, hover states, `@keyframes`, and attribute-based selectors.

| Category | Selectors | What it does |
|----------|-----------|-------------|
| Grid container | `[data-beehive-deck]` | `position: relative`, margin centering, font inheritance |
| Hex wrapper | `[data-beehive-hex]` | `position: absolute` |
| Hex link | `[data-beehive-hex-link]` | Perspective, entry animation, cursor, transform-origin |
| Hex background | `[data-beehive-hex-link]::after` | Hexagon clip-path, background tint, hover glow |
| 3D flip | `[data-beehive-hex-inner]`, `[data-flipped]` | `preserve-3d`, `rotateY(180deg)` |
| Face clipping | `[data-beehive-hex-face]` | `clip-path: polygon()`, `backface-visibility: hidden` |
| Back face | `[data-beehive-hex-face="back"]` | Dark/light background colours |
| Logo | `[data-beehive-hex-logo]` | Sizing, object-fit, drop-shadow |
| Text | `[data-beehive-hex-text]` | Flex layout, responsive font sizing via `clamp()` |
| Theme variants | `[data-theme="light"] ...` | Light-mode colour overrides |
| Entry animation | `@keyframes beehive-deck-scale-in` | Scale 0.5→1 + fade in |
