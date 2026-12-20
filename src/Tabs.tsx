import React, { useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, ScrollView } from 'react-native';
import { Box, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface TabItem { id: string; label: string; badge?: number }

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChangeTab: (id: string) => void;
  /** 'underline' (sliding indicator) or 'pill' (segmented) */
  variant?: 'underline' | 'pill';
}

/** Scrollable tabs with an animated indicator (RN Animated, no Reanimated). */
export function Tabs({ tabs, activeTab, onChangeTab, variant = 'underline' }: TabsProps) {
  const t = usePropyTheme();
  const layouts = useRef<Record<string, { x: number; w: number }>>({});
  const x = useRef(new Animated.Value(0)).current, w = useRef(new Animated.Value(0)).current;
  const scroll = useRef<any>(null);
  const [, force] = useState(0);
  const move = (animate = true) => {
    const l = layouts.current[activeTab]; if (!l) return;
    const cfg = { useNativeDriver: false, duration: animate ? 220 : 0 } as const;
    Animated.parallel([Animated.timing(x, { toValue: l.x, ...cfg }), Animated.timing(w, { toValue: l.w, ...cfg })]).start();
    scroll.current?.scrollTo({ x: Math.max(0, l.x - 40), animated: animate });
  };
  useEffect(() => move(), [activeTab]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLayout = (id: string) => (e: LayoutChangeEvent) => {
    layouts.current[id] = { x: e.nativeEvent.layout.x, w: e.nativeEvent.layout.width };
    if (id === activeTab) { move(false); force((n) => n + 1); }
  };
  const pill = variant === 'pill';
  return (
    <ScrollView ref={scroll} horizontal showsHorizontalScrollIndicator={false}>
      <Box flexRow relative p={pill ? 1 : 0} bg={pill ? t.inputBg : 'transparent'} rounded={pill ? 'full' : undefined}>
        <Animated.View style={{ position: 'absolute', left: x, width: w, ...(pill
          ? { top: 4, bottom: 4, borderRadius: 999, backgroundColor: t.primary }
          : { bottom: 0, height: 3, borderRadius: 2, backgroundColor: t.primary }) }} />
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <TouchableBox key={tab.id} onLayout={onLayout(tab.id)} onPress={() => onChangeTab(tab.id)} px={4} py={pill ? 2 : 3} flexRow itemsCenter gap={1.5}>
              <Text fontSize={13} semibold={active} color={active ? (pill ? 'white' : t.primary) : t.muted}>{tab.label}</Text>
              {tab.badge ? <Box px={1.5} rounded="full" bg={t.danger}><Text fontSize={10} color="white" bold>{tab.badge}</Text></Box> : null}
            </TouchableBox>
          );
        })}
      </Box>
    </ScrollView>
  );
}
