# ConfirmDialog

`import { ConfirmDialog } from 'rn-propy-components';`

## Usage

```tsx
<ConfirmDialog visible title="Delete account?" destructive onConfirm={del} onClose={close} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `onConfirm` | `() => void` | yes |  |  |
| `confirmLabel` | `string` |  | `'Confirm'` |  |
| `cancelLabel` | `string` |  | `'Cancel'` |  |
| `destructive` | `boolean` |  |  |  |
| `loading` | `boolean` |  |  |  |

Also accepts all props of `Omit<DialogProps, 'actions'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Modal.tsx`](../src/Modal.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
