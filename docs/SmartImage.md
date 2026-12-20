# SmartImage

`import { SmartImage } from 'rn-propy-components';`

Image with loading placeholder (shape-aware), spinner and error fallback.

## Usage

```tsx
<SmartImage source={url} placeholder={{landscape: L, portrait: P, square: S}} fallback={broken} style={{width:'100%',height:200}} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `source` | `ImageSourcePropType \| string` | yes |  |  |
| `placeholder` | `ImageSourcePropType \| { landscape?: ImageSourcePropType; portrait?: ImageSourcePropType; square?: ImageSourcePropType }` |  |  | shown while loading (pick by shape with an object) |
| `fallback` | `ImageSourcePropType` |  |  | shown when loading fails |
| `showSpinner` | `boolean` |  |  |  |
| `containerProps` | `BoxProps` |  |  |  |

Also accepts all props of `Omit<ImageProps, 'source'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/SmartImage.tsx`](../src/SmartImage.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
