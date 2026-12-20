# NotFound

`import { NotFound } from 'rn-propy-components';`

## Usage

```tsx
<ScrollFade color="#fff" />   <Skeleton width={120} height={14} />   <ErrorState message={msg} onRetry={refetch} />   <NotFound title="No results" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` |  | `'Nothing here'` |  |
| `message` | `string` |  |  |  |
| `icon` | `React.ReactNode` |  |  | illustration / icon above the title |
| `action` | `React.ReactNode` |  |  |  |

Also accepts all props of `BoxProps` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/NotFound.tsx`](../src/NotFound.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
