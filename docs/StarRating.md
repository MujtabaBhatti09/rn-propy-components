# StarRating

`import { StarRating } from 'rn-propy-components';`

Partial-fill stars with no native dependencies (clipped text glyphs).

## Usage

```tsx
<RatingInput value={r} onChange={setR} />                            <StarRating rating={4.3} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `rating` | `number` | yes |  | e.g. 3.5 |
| `maxStars` | `number` |  | `5` |  |
| `starSize` | `number` |  | `24` |  |
| `activeColor` | `ColorValue` |  | `'#FF8D28'` |  |
| `inactiveColor` | `ColorValue` |  | `'#CCCCCC'` |  |
| `spacing` | `number` |  | `2` |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/StarRating.tsx`](../src/StarRating.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
