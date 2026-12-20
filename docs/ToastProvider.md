# ToastProvider

`import { ToastProvider } from 'rn-propy-components';`

## Usage

```tsx
<ToastProvider><PermissionProvider can={p => perms.includes(p)}><App/></PermissionProvider></ToastProvider>
toast.success('Saved'); toast.error('Failed', 'Network'); useToast().show({ message, action: { label: 'Undo', onPress } })
```

Source: [`src/Toast.tsx`](../src/Toast.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
