# StatusIsland

`import { StatusIsland } from 'rn-propy-components';`

## Usage

```tsx
<StatusIsland type={isConnected ? null : 'offline'} />                 // offline|slow|error|success|info|loading
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `type` | `IslandType \| null` |  |  | null/undefined hides it |
| `message` | `string` |  |  |  |
| `autoHideMs` | `number` |  | `3500` | auto hide (ms) for error/success/info; 0 = sticky. offline/slow/loading stay until type changes |
| `onHide` | `() => void` |  |  |  |
| `icon` | `React.ReactNode` |  |  |  |

Source: [`src/StatusIsland.tsx`](../src/StatusIsland.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
