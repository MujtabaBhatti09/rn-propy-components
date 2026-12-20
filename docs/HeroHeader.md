# HeroHeader

`import { HeroHeader } from 'rn-propy-components';`

## Usage

```tsx
<HeroHeader title="Welcome" subtitle="Sign in to continue" image={require('./hero.png')}>{form}</HeroHeader>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `subtitle` | `string` |  |  |  |
| `image` | `ImageSourcePropType` |  |  |  |
| `bg` | `string` |  |  |  |
| `children` | `React.ReactNode` |  |  | content in the rounded sheet below (forms on auth screens) |
| `minHeight` | `number` |  | `180` |  |

Source: [`src/HeroHeader.tsx`](../src/HeroHeader.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
