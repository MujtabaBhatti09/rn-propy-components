# Header

`import { Header } from 'rn-propy-components';`

## Usage

```tsx
<Header title="Orders" subtitle="12 active" onBack={…} right={<Icon icon={Bell}/>} centerTitle />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` |  |  |  |
| `subtitle` | `string` |  |  |  |
| `titleProps` | `TextComponentProps` |  |  |  |
| `onBack` | `() => void` |  |  | show back arrow; called on press |
| `backIcon` | `React.ReactNode` |  |  |  |
| `left` | `React.ReactNode` |  |  |  |
| `right` | `React.ReactNode` |  |  |  |
| `centerTitle` | `boolean` |  |  | center the title (iOS style) |
| `safeTop` | `boolean` |  | `true` | add top safe-area padding (default true) |
| `color` | `ColorValue` |  |  |  |

Also accepts all props of `Omit<BoxProps, "left" | "right">` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Header.tsx`](../src/Header.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
