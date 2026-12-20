# PropyThemeProvider

`import { PropyThemeProvider } from 'rn-propy-components';`

Wrap your app once to re-brand every component: <PropyThemeProvider theme={{ primary: '#0a7' }}>

## Usage

```tsx
<PropyThemeProvider theme={{ primary: '#0E9F6E', primaryLight: '#DEF7EC', fontFamily: 'Inter', boldFontFamily: 'Inter-Bold', radius: 14 }}>
<PropyThemeProvider theme={{ badgeVariants: BADGE_VARIANTS }}>…</PropyThemeProvider>
```

Source: [`src/theme.tsx`](../src/theme.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
