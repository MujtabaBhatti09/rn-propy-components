# Card

`import { Card } from 'rn-propy-components';`

## Usage

```tsx
<Card onPress={…} variant="elevated|outline|flat" gradient={['#FF8D28','#FFB46B']}>…</Card>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `onPress` | `() => void` |  |  |  |
| `gradient` | `string[]` |  |  | gradient background (needs react-native-linear-gradient) |
| `gradientAngle` | `number` |  | `135` |  |
| `variant` | `'elevated' \| 'outline' \| 'flat'` |  | `'elevated'` | 'elevated' (shadow), 'outline' (border), 'flat' |
| `children` | `React.ReactNode` |  |  |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Card.tsx`](../src/Card.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
