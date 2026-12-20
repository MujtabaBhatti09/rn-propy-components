# Button

`import { Button } from 'rn-propy-components';`

## Usage

```tsx
<Button title="Login" onPress={…} variant="primary|primaryLight|secondary|outline|outlineDark|danger|gray|ghost" size="sm|md|lg" loading leftIcon={<Icon …/>} fullWidth />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `variant` | `ButtonVariant` |  | `'primary'` |  |
| `size` | `ButtonSize` |  | `'md'` |  |
| `leftIcon` | `ButtonIcon` |  |  |  |
| `rightIcon` | `ButtonIcon` |  |  |  |
| `loading` | `boolean` |  |  |  |
| `fullWidth` | `boolean` |  |  |  |
| `textProps` | `TextComponentProps` |  |  |  |

Also accepts all props of `TouchableBoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Button.tsx`](../src/Button.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
