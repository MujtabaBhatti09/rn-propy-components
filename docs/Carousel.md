# Carousel

`import { Carousel } from 'rn-propy-components';`

Paging carousel with autoplay and pagination (FlatList, no Reanimated).

## Usage

```tsx
<Carousel data={banners} height={180} autoPlay pagination="dots|bars" renderItem={b => <SmartImage source={b.url} style={{flex:1,borderRadius:16}}/>} itemWidth={300} gap="12" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | `T[]` | yes |  |  |
| `renderItem` | `(item: T, index: number) => React.ReactNode` | yes |  |  |
| `height` | `number` |  | `200` |  |
| `itemWidth` | `number` |  |  | item width; default = container width (full-page). Smaller → peeking cards |
| `gap` | `number` |  | `0` |  |
| `autoPlay` | `boolean` |  |  |  |
| `autoPlayInterval` | `number` |  | `3500` |  |
| `loop` | `boolean` |  | `true` | wrap back to the first item |
| `pagination` | `boolean \| 'dots' \| 'bars'` |  | `'dots'` |  |
| `activeDotColor` | `ColorValue` |  |  |  |
| `dotColor` | `ColorValue` |  | `'#D1D5DB'` |  |
| `onIndexChange` | `(i: number) => void` |  |  |  |

Source: [`src/Carousel.tsx`](../src/Carousel.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
