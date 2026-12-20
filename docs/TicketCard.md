# TicketCard

`import { TicketCard } from 'rn-propy-components';`

Ticket with perforated divider, detail rows, total and optional QR.

## Usage

```tsx
<TicketCard title="Day pass" code="A1B2" rows={[{label:'Adults',value:'2'}]} total={{label:'Total',value:'Rs 1,000'}} qr={<QR/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `code` | `string` |  |  |  |
| `rows` | `{ label: string; value: React.ReactNode }[]` | yes |  |  |
| `total` | `{ label: string; value: React.ReactNode }` |  |  |  |
| `qr` | `React.ReactNode` |  |  | QR / barcode element |
| `notchColor` | `ColorValue` |  |  |  |

Also accepts all props of `Omit<CardProps, 'children'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Cards.tsx`](../src/Cards.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
