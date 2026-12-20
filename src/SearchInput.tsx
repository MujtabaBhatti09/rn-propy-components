import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { Box, Row, BoxProps, TouchableBox, Text } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface SearchInputProps extends BoxProps {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  /** icon inside a coloured circle on the left */
  icon?: React.ReactNode;
  iconBg?: string;
  /** show a clear (×) button when there's text */
  clearable?: boolean;
  inputProps?: TextInputProps;
}

export function SearchInput({ value, onChangeText, placeholder = 'Search', icon, iconBg, clearable = true, inputProps, ...rest }: SearchInputProps) {
  const t = usePropyTheme();
  return (
    <Row itemsCenter gap={3} py={2.5} px={3.5} rounded={`${t.radius + 4}px` as any} bg={t.surface} shadow="sm" {...rest}>
      {icon ? <Box p={2.5} rounded="full" bg={iconBg ?? t.primary}>{icon}</Box> : null}
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={t.placeholder}
        returnKeyType="search" allowFontScaling={false}
        style={{ flex: 1, fontSize: 14, color: t.text, paddingVertical: 0, includeFontPadding: false, fontFamily: t.fontFamily }} {...inputProps} />
      {clearable && value ? <TouchableBox hitSlop={10} onPress={() => onChangeText('')}><Text color={t.muted} fontSize={16}>×</Text></TouchableBox> : null}
    </Row>
  );
}
