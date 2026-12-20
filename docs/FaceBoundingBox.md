# FaceBoundingBox

`import { FaceBoundingBox } from 'rn-propy-components';`

Corner-bracket box drawn at detector bounds (screen coordinates).

## Usage

```tsx
<OvalOverlay detected={face} label="Fit your face" />  <CardFrameOverlay aligned progress={p} />  <FaceBoundingBox bounds={b} detected />
```

Source: [`src/CaptureOverlays.tsx`](../src/CaptureOverlays.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
