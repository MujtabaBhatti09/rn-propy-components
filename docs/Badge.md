# Badge

`import { Badge } from 'rn-propy-components';`

## Usage

```tsx
<Badge text="New" variant="success" />   <StatusChip status="Approved" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `text` | `string` | yes |  |  |
| `variant` | `BadgeVariant` |  | `'success'` |  |
| `icon` | `React.ReactNode` |  |  | node rendered before the text (icon, dot…) |
| `textProps` | `TextComponentProps` |  |  |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Badge.tsx`](../src/Badge.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
