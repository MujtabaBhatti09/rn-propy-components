# Dialog

`import { Dialog } from 'rn-propy-components';`

Title + text + action buttons.

## Usage

```tsx
<Dialog visible title="Saved" description={['Line 1','Line 2']} actions={[{label:'OK',onPress:close}]} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` |  |  |  |
| `description` | `string \| string[]` |  |  | string or list of paragraphs |
| `icon` | `React.ReactNode` |  |  |  |
| `actions` | `DialogAction[]` |  | `[]` |  |
| `vertical` | `boolean` |  |  | stack buttons vertically |
| `children` | `React.ReactNode` |  |  |  |

Also accepts all props of `Omit<ModalProps, 'children'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Modal.tsx`](../src/Modal.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
