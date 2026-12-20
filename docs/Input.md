# Input

`import { Input } from 'rn-propy-components';`

Text field with label, icons, password toggle, textarea mode and error state.

## Usage

```tsx
<Input label="Email" value={v} onChangeText={setV} left={<Icon icon={Mail}/>} error={err} />
<Input label="Password" password value={p} onChangeText={setP} renderPasswordToggle={vis => <Icon icon={vis ? EyeOff : Eye}/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `label` | `string` |  |  |  |
| `required` | `boolean` |  |  |  |
| `hint` | `string` |  |  |  |
| `error` | `string` |  |  |  |
| `left` | `React.ReactNode` |  |  | element on the left (icon) |
| `right` | `React.ReactNode` |  |  | element on the right |
| `password` | `boolean` |  |  | secure entry with a show/hide toggle |
| `renderPasswordToggle` | `(visible: boolean) => React.ReactNode` |  |  | custom show/hide toggle renderer |
| `multiline` | `boolean` |  |  | textarea mode |
| `maxLength` | `number` |  |  | hard character limit |
| `disabled` | `boolean` |  |  |  |
| `containerProps` | `BoxProps` |  |  |  |
| `fieldProps` | `BoxProps` |  |  |  |
| `inputStyle` | `TextInputProps['style']` |  |  |  |

Also accepts all props of `Omit<TextInputProps, 'style'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Input.tsx`](../src/Input.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
