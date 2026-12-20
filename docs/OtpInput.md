# OtpInput

`import { OtpInput } from 'rn-propy-components';`

## Usage

```tsx
<OtpInput length={6} onComplete={verify} error={err} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `length` | `number` |  | `6` |  |
| `value` | `string` |  |  |  |
| `onChange` | `(code: string) => void` |  |  |  |
| `onComplete` | `(code: string) => void` |  |  | fires once every cell is filled |
| `label` | `string` |  |  |  |
| `required` | `boolean` |  |  |  |
| `error` | `string` |  |  |  |
| `secure` | `boolean` |  |  |  |
| `autoFocus` | `boolean` |  |  |  |
| `cellSize` | `number` |  | `48` |  |

Source: [`src/OtpInput.tsx`](../src/OtpInput.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
