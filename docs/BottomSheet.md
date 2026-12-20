# BottomSheet

`import { BottomSheet } from 'rn-propy-components';`

## Usage

```tsx
<BottomSheet ref={sheet} minHeight={160} maxHeight={520} backdrop onClose={…}>…</BottomSheet>   // sheet.current.expand()
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `minHeight` | `number` | yes |  | collapsed height (px) |
| `maxHeight` | `number` | yes |  | expanded height (px) |
| `autoOpen` | `boolean` |  |  | open on mount (default true) |
| `backdrop` | `boolean` |  |  | show dimmed backdrop; tapping it closes |
| `onClose` | `() => void` |  |  |  |
| `onSnap` | `(state: 'collapsed' \| 'expanded') => void` |  |  |  |
| `renderHandle` | `() => React.ReactNode` |  |  |  |
| `children` | `React.ReactNode` |  |  |  |

Source: [`src/BottomSheet.tsx`](../src/BottomSheet.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
