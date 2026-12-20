# Grid

`import { Grid } from 'rn-propy-components';`

Equal-width grid with gaps; last row keeps column widths.

## Usage

```tsx
<Grid data={items} columns={3} renderItem={i => <Tile …/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `data` | `T[]` | yes |  |  |
| `renderItem` | `(item: T, index: number) => React.ReactNode` | yes |  |  |
| `columns` | `number` |  | `2` |  |
| `gap` | `number` |  | `12` |  |
| `static` | `boolean` |  |  | render as a plain View (inside another ScrollView) instead of FlatList |

Also accepts all props of `Omit<FlatListProps<T>, 'renderItem' | 'numColumns'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Grid.tsx`](../src/Grid.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
