# SyncStatus

`import { SyncStatus } from 'rn-propy-components';`

## Usage

```tsx
<SyncStatus syncing={s} pending={3} onPress={syncNow} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `syncing` | `boolean` |  |  |  |
| `pending` | `number` |  | `0` | items waiting to upload |
| `lastSyncedLabel` | `string` |  |  |  |
| `error` | `string` |  |  |  |
| `onPress` | `() => void` |  |  |  |
| `labels` | `{ syncing?: string; pending?: (n: number) => string; synced?: string }` |  | `{}` |  |

Source: [`src/SyncStatus.tsx`](../src/SyncStatus.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
