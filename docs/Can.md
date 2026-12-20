# Can

`import { Can } from 'rn-propy-components';`

Renders children only when allowed.

## Usage

```tsx
<Can permission="orders.delete" fallback={null}><Button title="Delete"/></Can>     // useCan('x')
```

Source: [`src/Can.tsx`](../src/Can.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
