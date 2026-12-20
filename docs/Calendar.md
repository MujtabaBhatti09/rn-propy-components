# Calendar

`import { Calendar } from 'rn-propy-components';`

Dependency-free month calendar with single or range highlight.

## Usage

```tsx
<Calendar selected={iso} onDayPress={setIso} />                       // inline
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `selected` | `string \| [string \| null, string \| null] \| null` |  |  | single date or [start, end] (ISO 'YYYY-MM-DD') |
| `onDayPress` | `(iso: string) => void` | yes |  |  |
| `minDate` | `string` |  |  |  |
| `maxDate` | `string` |  |  |  |
| `initialMonth` | `string` |  |  |  |
| `firstDayOfWeek` | `0 \| 1` |  | `0` |  |
| `months` | `string[]` |  | `DEFAULT_MONTHS` |  |
| `weekdays` | `string[]` |  | `DEFAULT_WEEKDAYS` |  |

Source: [`src/Calendar.tsx`](../src/Calendar.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
