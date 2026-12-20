# Radio

`import { Radio } from 'rn-propy-components';`

## Usage

```tsx
<Radio label="Male" value="m" selected={g==='m'} onChange={setG} />   <RadioGroup options={…} value={g} onChange={setG} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | `string` | yes |  |  |
| `value` | `T` | yes |  |  |
| `selected` | `boolean` | yes |  |  |
| `onChange` | `(value: T) => void` | yes |  |  |
| `color` | `ColorValue` |  | `'green.500'` |  |
| `size` | `number` |  | `18` |  |

Source: [`src/Radio.tsx`](../src/Radio.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
