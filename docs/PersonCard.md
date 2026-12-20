# PersonCard

`import { PersonCard } from 'rn-propy-components';`

## Usage

```tsx
<PersonCard name="Ali Khan" subtitle="Engineer" avatar={url} right={<StatusChip status="Approved"/>} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `name` | `string` | yes |  |  |
| `subtitle` | `string` |  |  |  |
| `avatar` | `ImageSourcePropType \| string` |  |  |  |
| `right` | `React.ReactNode` |  |  |  |
| `children` | `React.ReactNode` |  |  | extra content under the header (attendance times, stats) |

Also accepts all props of `Omit<CardProps, 'children' | 'right'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Cards.tsx`](../src/Cards.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
