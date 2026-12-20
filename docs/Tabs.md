# Tabs

`import { Tabs } from 'rn-propy-components';`

Scrollable tabs with an animated indicator (RN Animated, no Reanimated).

## Usage

```tsx
<Tabs tabs={[{id:'a',label:'All',badge:3}]} activeTab={tab} onChangeTab={setTab} variant="underline|pill" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `tabs` | `TabItem[]` | yes |  |  |
| `activeTab` | `string` | yes |  |  |
| `onChangeTab` | `(id: string) => void` | yes |  |  |
| `variant` | `'underline' \| 'pill'` |  | `'underline'` | 'underline' (sliding indicator) or 'pill' (segmented) |

Source: [`src/Tabs.tsx`](../src/Tabs.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
