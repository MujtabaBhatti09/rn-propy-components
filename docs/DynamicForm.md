# DynamicForm

`import { DynamicForm } from 'rn-propy-components';`

## Usage

```tsx
<DynamicForm fields={[{heading:'Personal'},{key:'name',title:'Name',required:true},{key:'age',type:'number',inline:true},{key:'city',type:'select',options,inline:true}]}
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `fields` | `FormField[]` | yes |  |  |
| `values` | `Record<string, any>` | yes |  |  |
| `onChange` | `(key: string, value: any) => void` | yes |  |  |
| `errors` | `Record<string, string \| undefined>` |  | `{}` |  |
| `renderField` | `(field: Extract<FormField, { key: string }>, value: any, set: (v: any) => void) => React.ReactNode \| undefined` |  |  | render your own control for a field; return undefined to fall back |

Source: [`src/DynamicForm.tsx`](../src/DynamicForm.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
