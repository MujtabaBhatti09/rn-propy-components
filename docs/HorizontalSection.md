# HorizontalSection

`import { HorizontalSection } from 'rn-propy-components';`

"Title  ·  See all" + horizontal scrolling row — home-screen rails.

## Usage

```tsx
<HorizontalSection title="Animals" actionLabel="See all" data={animals} renderItem={a => <MediaCard width={160} image={a.img} title={a.name}/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `actionLabel` | `string` |  |  |  |
| `onActionPress` | `() => void` |  |  |  |
| `data` | `T[]` | yes |  |  |
| `renderItem` | `(item: T, index: number) => React.ReactNode` | yes |  |  |
| `keyExtractor` | `(item: T, index: number) => string` |  |  |  |
| `gap` | `number` |  | `12` |  |
| `inset` | `number` |  | `16` | horizontal padding of the list |

Source: [`src/SectionList.tsx`](../src/SectionList.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
