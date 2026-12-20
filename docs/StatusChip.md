# StatusChip

`import { StatusChip } from 'rn-propy-components';`

## Usage

```tsx
<Badge text="New" variant="success" />   <StatusChip status="Approved" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `status` | `string` | yes |  |  |
| `map` | `Record<string, BadgeVariant>` |  |  | override / extend the status → variant mapping (keys lowercase) |

Also accepts all props of `Omit<BadgeProps, 'text' | 'variant'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/StatusChip.tsx`](../src/StatusChip.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
