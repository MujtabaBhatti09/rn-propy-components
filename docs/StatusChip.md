# StatusChip

`import { StatusChip } from 'rn-propy-components';`

## Usage

```tsx
<Badge text="VIP" variant="vip" />   <StatusChip status="Draft" map={{ draft: 'draft' }} />
<Badge text="New" variant="success" />   <StatusChip status="Approved" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `status` | `'Pending' \| 'Approved' \| 'Completed' \| 'Rejected' \| 'In Process' \| 'Fee Unpaid' \| (string & {})` | yes |  | Common words autocomplete; any string works. |
| `map` | `Record<string, BadgeVariant>` |  |  | override / extend the status → variant mapping (keys lowercase) |

Also accepts all props of `Omit<BadgeProps, 'text' | 'variant'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/StatusChip.tsx`](../src/StatusChip.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
