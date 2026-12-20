# FilterTabs

`import { FilterTabs } from 'rn-propy-components';`

Horizontally scrolling pill filters.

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
| `getLabel` | `(tab: T) => string` |  | `(t) => t` | display label (e.g. translation) |
| `activeColor` | `ColorValue` |  | `'orange.500'` |  |

Source: [`src/FilterTabs.tsx`](../src/FilterTabs.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
