# MediaCard

`import { MediaCard } from 'rn-propy-components';`

## Usage

```tsx
<MediaCard image={img} title="Lion" subtitle="Big cats" layout="vertical|horizontal|cover" meta={<MetaItem icon={<Icon icon={Pin}/>} text="Zone B"/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `image` | `ImageSourcePropType \| string` |  |  |  |
| `imageHeight` | `number` |  | `140` |  |
| `title` | `string` | yes |  |  |
| `subtitle` | `string` |  |  |  |
| `overlay` | `React.ReactNode` |  |  | small chips/badges over the image (top-left) |
| `meta` | `React.ReactNode` |  |  | row under the title (location, time, price…) |
| `footer` | `React.ReactNode` |  |  |  |
| `layout` | `'vertical' \| 'horizontal' \| 'cover'` |  | `'vertical'` | 'vertical' (image on top) | 'horizontal' (thumbnail left) | 'cover' (text over image) |
| `width` | `number \| string` |  |  |  |

Also accepts all props of `Omit<CardProps, 'children'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Cards.tsx`](../src/Cards.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
