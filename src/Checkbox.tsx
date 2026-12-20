import React from 'react';
import { Box, BoxProps, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';

export interface CheckboxProps extends Omit<BoxProps, 'children'> {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  color?: ColorValue;
  disabled?: boolean;
}

export function Checkbox({ label, checked, onChange, color = 'blue.600', disabled, ...rest }: CheckboxProps) {
  return (
    <TouchableBox disabled={disabled} activeOpacity={0.8} onPress={() => onChange(!checked)}
      flexRow itemsCenter gap="2.5" opacity={disabled ? 0.5 : 1} {...(rest as any)}>
      <Box size="20px" rounded="md" itemsCenter justifyCenter bg={checked ? color : 'white'} border={1.5} borderColor={checked ? color : 'slate.400'}>
        {checked && <Text color="white" bold fontSize={12}>✓</Text>}
      </Box>
      {label ? <Text fontSize={13}>{label}</Text> : null}
    </TouchableBox>
  );
}
