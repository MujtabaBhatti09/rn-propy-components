# LightBox

`import { LightBox } from 'rn-propy-components';`

Full-screen swipeable image viewer with counter and dots.

## Usage

```tsx
<LightBox images={urls} visible={v} initialIndex={i} onClose={close} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `images` | `(string \| { uri: string; caption?: string })[]` | yes |  |  |
| `visible` | `boolean` | yes |  |  |
| `onClose` | `() => void` | yes |  |  |
| `initialIndex` | `number` |  | `0` |  |
| `backgroundColor` | `ColorValue` |  | `'rgba(0` |  |

Source: [`src/LightBox.tsx`](../src/LightBox.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
