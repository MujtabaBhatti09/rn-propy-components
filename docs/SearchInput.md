# SearchInput

`import { SearchInput } from 'rn-propy-components';`

## Usage

```tsx
<SearchInput value={q} onChangeText={setQ} icon={<Icon icon={Search} color="#fff"/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | `string` | yes |  |  |
| `onChangeText` | `(v: string) => void` | yes |  |  |
| `placeholder` | `string` |  | `'Search'` |  |
| `icon` | `React.ReactNode` |  |  | icon inside a coloured circle on the left |
| `iconBg` | `string` |  |  |  |
| `clearable` | `boolean` |  | `true` | show a clear (×) button when there's text |
| `inputProps` | `TextInputProps` |  |  |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/SearchInput.tsx`](../src/SearchInput.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
