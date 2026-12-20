# FloatingBubble

`import { FloatingBubble } from 'rn-propy-components';`

iOS AssistiveTouch-style draggable bubble that opens an action menu. Persist position via onPositionChange.

## Usage

```tsx
<FloatingBubble actions={[{key:'home',label:'Home',onPress:goHome}]} onPositionChange={save} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `actions` | `BubbleAction[]` | yes |  |  |
| `icon` | `React.ReactNode` |  |  |  |
| `size` | `number` |  | `56` |  |
| `initial` | `{ x: number; y: number }` |  |  |  |
| `snapToEdge` | `boolean` |  | `true` | snap to nearest side after drag (default true) |
| `onPositionChange` | `(p: { x: number; y: number }) => void` |  |  |  |

Source: [`src/FloatingBubble.tsx`](../src/FloatingBubble.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
