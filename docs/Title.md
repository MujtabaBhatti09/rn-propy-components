# Title

`import { Title } from 'rn-propy-components';`

## Usage

```tsx
<Title title="Popular" actionLabel="See all" onActionPress={…} />    <Divider />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `actionLabel` | `string` |  |  | right-hand action, e.g. "See all" |
| `onActionPress` | `() => void` |  |  |  |

Also accepts all props of `TextComponentProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Title.tsx`](../src/Title.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
