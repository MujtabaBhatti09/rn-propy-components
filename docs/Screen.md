# Screen

`import { Screen } from 'rn-propy-components';`

Page wrapper: safe areas, optional scroll + keyboard avoidance, header, sticky bottom, pull-to-refresh.

## Usage

```tsx
<Screen header={<Header title="Profile" onBack={nav.goBack}/>} keyboard stickyBottom={<Button title="Save"/>} refreshing={r} onRefresh={reload}>…</Screen>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `children` | `React.ReactNode` |  |  |  |
| `scroll` | `boolean` |  | `true` | scrollable body (default true) |
| `keyboard` | `boolean` |  |  | wrap in KeyboardView |
| `keyboardOffset` | `number` |  |  |  |
| `header` | `React.ReactNode` |  |  | element above content (e.g. <Header/>) — not scrolled |
| `stickyBottom` | `React.ReactNode` |  |  | element pinned at the bottom (CTA button) |
| `refreshing` | `boolean` |  |  | pull-to-refresh |
| `onRefresh` | `() => void` |  |  |  |
| `safeTop` | `boolean` |  |  |  |
| `safeBottom` | `boolean` |  | `true` |  |
| `contentProps` | `BoxProps` |  |  |  |

Also accepts all props of `ScrollBoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Screen.tsx`](../src/Screen.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
