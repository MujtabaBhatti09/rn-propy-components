# Skeleton

`import { Skeleton } from 'rn-propy-components';`

Pulsing placeholder block. Compose several for loading layouts.

## Usage

```tsx
<ScrollFade color="#fff" />   <Skeleton width={120} height={14} />   <ErrorState message={msg} onRetry={refetch} />   <NotFound title="No results" />
```

Source: [`src/Skeleton.tsx`](../src/Skeleton.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
