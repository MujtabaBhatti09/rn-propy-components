# RadioGroup

`import { RadioGroup } from 'rn-propy-components';`

## Usage

```tsx
<Radio label="Male" value="m" selected={g==='m'} onChange={setG} />   <RadioGroup options={…} value={g} onChange={setG} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `options` | `{ label: string; value: T }[]` | yes |  |  |
| `value` | `T` |  |  |  |
| `onChange` | `(value: T) => void` | yes |  |  |
| `color` | `ColorValue` |  |  |  |

Source: [`src/Radio.tsx`](../src/Radio.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
