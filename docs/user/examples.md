# 🧪 Examples

Copy-paste snippets for common setups. All examples assume you've imported the component and have an `items` array defined.

---

## Basic Grid (defaults)

No config needed. 5 hexagons per row, 65px hex radius, auto-detected theme.

```tsx
import { BeehiveDeck } from '@8aratta/beehive-deck';

const items = [
  { id: 'react', title: 'React', description: '4 Years Exp.', logoUrl: '/logos/react.svg' },
  { id: 'ts', title: 'TypeScript', description: '3 Years Exp.', logoUrl: '/logos/ts.svg' },
  { id: 'node', title: 'Node.js', description: '4 Years Exp.', logoUrl: '/logos/node.svg' },
];

<BeehiveDeck items={items} />
```

---

## Smaller Grid with Larger Hexes

Fewer columns, bigger hexes — great for a small showcase.

```tsx
<BeehiveDeck items={items} maxWidth={3} hexSize={90} />
```

---

## Force Dark Theme

Ignore the OS setting and always render dark.

```tsx
<BeehiveDeck items={items} theme="dark" />
```

---

## Force Light Theme

```tsx
<BeehiveDeck items={items} theme="light" />
```

---

## With App Theme Context

Pass your app's theme state down to keep everything in sync.

```tsx
import { useTheme } from './contexts';

function Skills() {
  const { theme } = useTheme();
  return <BeehiveDeck items={items} theme={theme} />;
}
```

---

## Custom Front Face — Emoji Icons

Replace logos with emoji or any ReactNode.

```tsx
<BeehiveDeck
  items={items}
  renderFront={(item) => (
    <span style={{ fontSize: '2.5rem' }}>
      {item.id === 'react' ? '⚛️' : item.id === 'ts' ? '🔷' : '📦'}
    </span>
  )}
/>
```

---

## Custom Back Face — With Links

Add interactive content to the flipped side.

```tsx
<BeehiveDeck
  items={items}
  renderBack={(item) => (
    <div style={{ textAlign: 'center' }}>
      <strong>{item.title}</strong>
      <p>{item.description}</p>
      <a href={`/skills/${item.id}`} style={{ color: '#4fc3f7' }}>
        Details →
      </a>
    </div>
  )}
/>
```

---

## Fully Custom Both Faces

```tsx
<BeehiveDeck
  items={items}
  renderFront={(item) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
      <img src={item.logoUrl} alt="" style={{ width: '40%' }} />
      <small>{item.title}</small>
    </div>
  )}
  renderBack={(item) => (
    <div style={{ padding: '8%', textAlign: 'center' }}>
      <h4 style={{ margin: 0 }}>{item.title}</h4>
      <p style={{ margin: '0.25rem 0', fontSize: '0.8rem' }}>{item.description}</p>
    </div>
  )}
/>
```

---

## Skills Grid (from devicons CDN)

A real-world tech stack showcase using devicon SVGs.

```tsx
<BeehiveDeck
  items={[
    { id: 'csharp', title: 'C#', description: '8 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg' },
    { id: 'typescript', title: 'TypeScript', description: '3 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
    { id: 'react', title: 'React', description: '4 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { id: 'nodejs', title: 'Node.js', description: '4 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    { id: 'docker', title: 'Docker', description: '2 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
    { id: 'git', title: 'Git', description: '6 Years Exp.', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  ]}
  theme="dark"
/>
```

---

## With Custom CSS Override

Add a wrapper class and style the back face and hover in your own stylesheet.

```tsx
<div className="my-deck">
  <BeehiveDeck items={items} />
</div>
```

```css
.my-deck [data-beehive-hex-face="back"] {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.my-deck [data-beehive-hex-link]:hover::after {
  background-color: rgba(102, 126, 234, 0.3);
}
```

---

## Wide Grid (Many Items)

For larger datasets, bump `maxWidth` to fit more per row.

```tsx
<BeehiveDeck items={manyItems} maxWidth={7} hexSize={55} />
```

---

## Compact Mobile-First Grid

Start small — the responsive breakpoints will adapt upward.

```tsx
<BeehiveDeck items={items} maxWidth={3} hexSize={50} />
```
