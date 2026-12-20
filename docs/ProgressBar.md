# ProgressBar

`import { ProgressBar } from 'rn-propy-components';`

## Usage

```tsx
<ProgressBar value={0.4} showPercent />   <ShiftProgress shiftStart="09:00" shiftEnd="17:00" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | `number` | yes |  | 0..1 |
| `height` | `number` |  | `8` |  |
| `color` | `ColorValue` |  |  |  |
| `trackColor` | `ColorValue` |  |  |  |
| `animated` | `boolean` |  | `true` |  |
| `label` | `string` |  |  |  |
| `showPercent` | `boolean` |  |  |  |

Source: [`src/ProgressBar.tsx`](../src/ProgressBar.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
