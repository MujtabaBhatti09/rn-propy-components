# CollapsibleHeader

`import { CollapsibleHeader } from 'rn-propy-components';`

## Usage

```tsx
<CollapsibleHeader header={<Banner/>} minHeight={270}>…</CollapsibleHeader>
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `header` | `React.ReactNode` | yes |  | the hero / banner that shrinks |
| `children` | `React.ReactNode` | yes |  |  |
| `maxHeight` | `number` |  | `Dimensions.get('window').height` | header height at rest (default: full screen) |
| `minHeight` | `number` |  | `270` | header height once collapsed |
| `revealContent` | `boolean` |  | `true` | fade + scale content in as the header collapses (default true) |

Also accepts all props of `ScrollViewProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/CollapsibleHeader.tsx`](../src/CollapsibleHeader.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
