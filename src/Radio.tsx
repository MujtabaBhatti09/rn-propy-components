import React from 'react';
import { Box, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';

export interface RadioProps<T extends string = string> {
  label: string;
  value: T;
  selected: boolean;
  onChange: (value: T) => void;
  color?: ColorValue;
  size?: number;
}

export function Radio<T extends string = string>({ label, value, selected, onChange, color = 'green.500', size = 18 }: RadioProps<T>) {
  return (
    <TouchableBox activeOpacity={0.8} onPress={() => onChange(value)} flexRow itemsCenter gap="3" py="2">
      <Box w={`${size}px`} h={`${size}px`} rounded="full" itemsCenter justifyCenter
        bg={selected ? color : 'transparent'} border={selected ? 0 : 1.5} borderColor="slate.500">
        {selected && <Text color="white" bold fontSize={size * 0.6}>✓</Text>}
      </Box>
      <Text fontSize={12}>{label}</Text>
    </TouchableBox>
  );
}

export interface RadioGroupProps<T extends string = string> {
  options: { label: string; value: T }[];
  value?: T;
  onChange: (value: T) => void;
  color?: ColorValue;
}
export function RadioGroup<T extends string = string>({ options, value, onChange, color }: RadioGroupProps<T>) {
  return <Box>{options.map((o) => <Radio key={o.value} {...o} selected={o.value === value} onChange={onChange} color={color} />)}</Box>;
}
