import React from 'react';
import { Box, Row, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';

export interface SectionTabsProps<T extends string = string> {
  tabs: T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  getLabel?: (tab: T) => string;
  activeColor?: ColorValue;
}

/** Equal-width tabs with an underline on the active one. */
export function SectionTabs<T extends string = string>({ tabs, activeTab, onTabChange, getLabel = (t) => t, activeColor = 'orange.500' }: SectionTabsProps<T>) {
  return (
    <Row>
      {tabs.map((tab) => {
        const active = tab === activeTab;
        return (
          <TouchableBox key={tab} flex1 itemsCenter pt="2" onPress={() => onTabChange(tab)}>
            <Text fontSize={13} bold={active} color={active ? activeColor : 'slate.500'} pb="2">{getLabel(tab)}</Text>
            <Box h="2px" selfStretch bg={active ? activeColor : 'slate.200'} />
          </TouchableBox>
        );
      })}
    </Row>
  );
}
