# CardFrameOverlay

`import { CardFrameOverlay } from 'rn-propy-components';`

ID-card frame (CNIC ratio 1.58) with shaded surroundings and a progress line.

## Usage

```tsx
<OvalOverlay detected={face} label="Fit your face" />  <CardFrameOverlay aligned progress={p} />  <FaceBoundingBox bounds={b} detected />
```

Source: [`src/CaptureOverlays.tsx`](../src/CaptureOverlays.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
