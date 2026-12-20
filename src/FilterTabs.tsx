import React from 'react';
import { Row, ScrollBox, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';

export interface FilterTabsProps<T extends string = string> {
  tabs: T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  /** display label (e.g. translation) */
  getLabel?: (tab: T) => string;
  activeColor?: ColorValue;
}

/** Horizontally scrolling pill filters. */
export function FilterTabs<T extends string = string>({ tabs, activeTab, onTabChange, getLabel = (t) => t, activeColor = 'orange.500' }: FilterTabsProps<T>) {
  return (
    <ScrollBox horizontal showsHorizontalScrollIndicator={false}>
      <Row gap="2">
        {tabs.map((tab) => {
          const active = tab === activeTab;
          return (
            <TouchableBox key={tab} activeOpacity={0.8} onPress={() => onTabChange(tab)}
              rounded="md" py="2" px="3" bg={active ? activeColor : 'white'}
              border={active ? 0 : 1} borderColor="orange.200">
              <Text fontSize={12} bold={active} color={active ? 'white' : 'black'}>{getLabel(tab)}</Text>
            </TouchableBox>
          );
        })}
      </Row>
    </ScrollBox>
  );
}
