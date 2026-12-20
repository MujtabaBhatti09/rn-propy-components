# BottomTabBar

`import { BottomTabBar } from 'rn-propy-components';`

## Usage

```tsx
<BottomTabBar items={[{key:'home',label:'Home',icon:(a,c)=><Icon icon={Home} color={c}/>}]} activeKey={route} onPress={navigate} floating centerAction={{icon:<Icon icon={Scan}/>,onPress:scan}} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `items` | `BottomTabItem[]` | yes |  |  |
| `activeKey` | `string` | yes |  |  |
| `onPress` | `(key: string) => void` | yes |  |  |
| `activeColor` | `ColorValue` |  |  |  |
| `inactiveColor` | `ColorValue` |  |  |  |
| `floating` | `boolean` |  |  | floating rounded bar instead of edge-to-edge |
| `centerAction` | `{ icon: React.ReactNode; onPress: () => void }` |  |  | big centre button (e.g. camera / scan) |

Source: [`src/BottomTabBar.tsx`](../src/BottomTabBar.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
