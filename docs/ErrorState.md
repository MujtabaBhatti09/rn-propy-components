# ErrorState

`import { ErrorState } from 'rn-propy-components';`

## Usage

```tsx
<ScrollFade color="#fff" />   <Skeleton width={120} height={14} />   <ErrorState message={msg} onRetry={refetch} />   <NotFound title="No results" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `message` | `string` | yes |  | message to show (extract it from your error yourself) |
| `onRetry` | `() => void` |  |  |  |
| `retryLabel` | `string` |  | `'Retry'` |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/ErrorState.tsx`](../src/ErrorState.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
