# PhoneInput

`import { PhoneInput } from 'rn-propy-components';`

Country-code picker + digits-only number. Single country → code is shown as a fixed prefix.

## Usage

```tsx
<PhoneInput value={{countryCode:'+92',number:''}} onChange={setPhone} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | `PhoneValue` | yes |  |  |
| `onChange` | `(v: PhoneValue) => void` | yes |  |  |
| `countries` | `Country[]` |  | `DEFAULT_COUNTRIES` |  |
| `label` | `string` |  |  |  |
| `required` | `boolean` |  |  |  |
| `placeholder` | `string` |  | `'3001234567'` |  |
| `maxLength` | `number` |  | `10` |  |
| `error` | `string` |  |  |  |
| `disabled` | `boolean` |  |  |  |

Source: [`src/PhoneInput.tsx`](../src/PhoneInput.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
