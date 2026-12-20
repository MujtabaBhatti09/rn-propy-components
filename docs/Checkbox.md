# Checkbox

`import { Checkbox } from 'rn-propy-components';`

## Usage

```tsx
<Checkbox label="Remember me" checked={c} onChange={setC} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | `string` |  |  |  |
| `checked` | `boolean` | yes |  |  |
| `onChange` | `(checked: boolean) => void` | yes |  |  |
| `color` | `ColorValue` |  | `'blue.600'` |  |
| `disabled` | `boolean` |  |  |  |

Also accepts all props of `Omit<BoxProps, 'children'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Checkbox.tsx`](../src/Checkbox.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
