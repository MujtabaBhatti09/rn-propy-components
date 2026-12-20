# WeatherCard

`import { WeatherCard } from 'rn-propy-components';`

## Usage

```tsx
<WeatherCard temperature={31} condition="Sunny" stats={[{label:'Humidity',value:'40%'}]} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `temperature` | `string \| number` | yes |  |  |
| `unit` | `string` |  | `'°C'` |  |
| `condition` | `string` | yes |  |  |
| `day` | `string` |  |  |  |
| `icon` | `React.ReactNode` |  |  |  |
| `stats` | `{ label: string; value: string }[]` |  | `[]` |  |

Also accepts all props of `Omit<CardProps, 'children'>` (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).

Source: [`src/Cards.tsx`](../src/Cards.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
