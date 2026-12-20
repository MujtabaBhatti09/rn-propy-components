# ScrollFade

`import { ScrollFade } from 'rn-propy-components';`

"More below" hint: stacked strips fading to `color` (no gradient lib), plus an arrow. Place absolutely at the bottom of a scroll area.

## Usage

```tsx
<ScrollFade color="#fff" />   <Skeleton width={120} height={14} />   <ErrorState message={msg} onRetry={refetch} />   <NotFound title="No results" />
```

Source: [`src/ScrollFade.tsx`](../src/ScrollFade.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
