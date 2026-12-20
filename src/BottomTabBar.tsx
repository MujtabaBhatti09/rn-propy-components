import React from 'react';
import { Box, Row, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export interface BottomTabItem {
  key: string;
  label: string;
  icon: (active: boolean, color: string) => React.ReactNode;
  badge?: number;
}

export interface BottomTabBarProps {
  items: BottomTabItem[];
  activeKey: string;
  onPress: (key: string) => void;
  activeColor?: ColorValue;
  inactiveColor?: ColorValue;
  /** floating rounded bar instead of edge-to-edge */
  floating?: boolean;
  /** big centre button (e.g. camera / scan) */
  centerAction?: { icon: React.ReactNode; onPress: () => void };
}

/**
 * Standalone bottom bar. With react-navigation:
 * tabBar={({ state, navigation }) => <BottomTabBar items={…} activeKey={state.routes[state.index].name} onPress={navigation.navigate} />}
 */
export function BottomTabBar({ items, activeKey, onPress, activeColor, inactiveColor, floating, centerAction }: BottomTabBarProps) {
  const t = usePropyTheme();
  const insets = useInsets();
  const on = activeColor ?? t.primary, off = inactiveColor ?? '#90A1B9';
  const half = Math.ceil(items.length / 2);
  const tab = (it: BottomTabItem) => {
    const a = it.key === activeKey, c = a ? on : off;
    return (
      <TouchableBox key={it.key} flex1 itemsCenter gap="1" py="2" onPress={() => onPress(it.key)} accessibilityRole="tab" accessibilityState={{ selected: a }}>
        <Box relative>
          {it.icon(a, c)}
          {it.badge ? <Box absolute style={{ top: -4, right: -10 }} px="1" rounded="full" bg={t.danger}><Text fontSize={9} color="white" bold>{it.badge}</Text></Box> : null}
        </Box>
        <Text fontSize={10} semibold={a} color={c}>{it.label}</Text>
      </TouchableBox>
    );
  };
  return (
    <Box bg={floating ? 'transparent' : t.surface} shadow={floating ? undefined : 'md'}
      style={{ paddingBottom: floating ? insets.bottom + 8 : insets.bottom, paddingHorizontal: floating ? 16 : 0 }}>
      <Row itemsCenter bg={t.surface} rounded={floating ? '3xl' : undefined} shadow={floating ? 'lg' : undefined} px="2">
        {centerAction ? <>
          {items.slice(0, half).map(tab)}
          <TouchableBox onPress={centerAction.onPress} w="56px" h="56px" rounded="full" bg={on} itemsCenter justifyCenter shadow="lg" style={{ marginTop: -24 }}>
            {centerAction.icon}
          </TouchableBox>
          {items.slice(half).map(tab)}
        </> : items.map(tab)}
      </Row>
    </Box>
  );
}
