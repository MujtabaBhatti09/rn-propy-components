# SectionTabs

`import { SectionTabs } from 'rn-propy-components';`

Equal-width tabs with an underline on the active one.

## Usage

```tsx
<FilterTabs tabs={['All','Open']} activeTab={t} onTabChange={setT} />   <SectionTabs … />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `tabs` | `T[]` | yes |  |  |
| `activeTab` | `T` | yes |  |  |
| `onTabChange` | `(tab: T) => void` | yes |  |  |
| `getLabel` | `(tab: T) => string` |  | `(t) => t` |  |
| `activeColor` | `ColorValue` |  | `'orange.500'` |  |

Source: [`src/SectionTabs.tsx`](../src/SectionTabs.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
