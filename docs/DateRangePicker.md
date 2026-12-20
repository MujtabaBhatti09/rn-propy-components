# DateRangePicker

`import { DateRangePicker } from 'rn-propy-components';`

## Usage

```tsx
<DateRangePicker label="Leave" value={{start,end}} onChange={setRange} maxDays={30} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | `DateRange` | yes |  |  |
| `onChange` | `(r: DateRange) => void` | yes |  |  |
| `applyLabel` | `string` |  | `'Apply'` |  |
| `clearLabel` | `string` |  | `'Clear'` |  |
| `maxDays` | `number` |  |  | max days in the range |

Also accepts all props of `Shared`.

Source: [`src/DatePicker.tsx`](../src/DatePicker.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
