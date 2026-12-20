# MasonryGrid

`import { MasonryGrid } from 'rn-propy-components';`

Pinterest-style grid: images keep their aspect ratio, placed into the shortest column.

## Usage

```tsx
<MasonryGrid images={urls} columns={2} onImagePress={(u,i)=>open(i)} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `images` | `string[]` | yes |  |  |
| `columns` | `number` |  | `2` |  |
| `gap` | `number` |  | `8` |  |
| `radius` | `number` |  | `12` |  |
| `onImagePress` | `(uri: string, index: number) => void` |  |  |  |
| `fallbackRatio` | `number` |  | `1` | used until real size is known |

Source: [`src/MasonryGrid.tsx`](../src/MasonryGrid.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
