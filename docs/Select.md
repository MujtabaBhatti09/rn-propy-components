# Select

`import { Select } from 'rn-propy-components';`

Dependency-free dropdown: tapping opens a bottom sheet list.

## Usage

```tsx
<Select label="City" options={[{label:'Lahore',value:'lhe'}]} value={city} onChange={setCity} searchable />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `options` | `SelectOption<V>[]` | yes |  |  |
| `value` | `V \| null \| undefined` | yes |  |  |
| `onChange` | `(value: V, option: SelectOption<V>) => void` | yes |  |  |
| `label` | `string` |  |  |  |
| `required` | `boolean` |  |  |  |
| `hint` | `string` |  |  |  |
| `placeholder` | `string` |  | `'Select…'` |  |
| `error` | `string` |  |  |  |
| `disabled` | `boolean` |  |  |  |
| `searchable` | `boolean` |  |  | show a filter box in the sheet |
| `searchPlaceholder` | `string` |  | `'Search'` |  |
| `emptyText` | `string` |  | `'No options'` |  |
| `renderItem` | `(o: SelectOption<V>, selected: boolean) => React.ReactNode` |  |  |  |

Source: [`src/Select.tsx`](../src/Select.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
