# KeyboardView

`import { KeyboardView } from 'rn-propy-components';`

## Usage

```tsx
<KeyboardView dismissOnTap offset={headerH}>…</KeyboardView>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `style` | `StyleProp<ViewStyle>` |  |  |  |
| `offset` | `number` |  | `0` | header height above this view |
| `behavior` | `KeyboardAvoidingViewProps['behavior']` |  | `Platform.OS === 'ios' ? 'padding' : 'height'` |  |
| `dismissOnTap` | `boolean` |  |  |  |
| `enabled` | `boolean` |  | `true` |  |
| `children` | `React.ReactNode` |  |  |  |

Source: [`src/KeyboardView.tsx`](../src/KeyboardView.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
