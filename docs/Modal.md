# Modal

`import { Modal } from 'rn-propy-components';`

Backdrop + card. Base for every dialog.

## Usage

```tsx
<Modal visible={v} onClose={close} position="center|bottom">…</Modal>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `visible` | `boolean` | yes |  |  |
| `onClose` | `() => void` |  |  |  |
| `dismissOnBackdrop` | `boolean` |  | `true` | tap backdrop to close (default true) |
| `position` | `'center' \| 'bottom'` |  | `'center'` |  |
| `animation` | `'fade' \| 'slide' \| 'none'` |  | `'fade'` |  |
| `backdropColor` | `ColorValue` |  | `'rgba(0` |  |
| `children` | `React.ReactNode` |  |  |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Modal.tsx`](../src/Modal.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
