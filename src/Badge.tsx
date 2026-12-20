import React from 'react';
import { Box, BoxProps, Text, TextComponentProps } from 'rn-propy-wind';

export type BadgeVariant = 'success' | 'danger' | 'warning' | 'info' | 'neutral' | 'successLight';

const VARIANTS: Record<BadgeVariant, { bg: string; fg: string; border?: string }> = {
  success: { bg: 'green.600', fg: 'white' },
  danger: { bg: 'red.600', fg: 'white' },
  warning: { bg: 'amber.400', fg: 'black' },
  info: { bg: 'sky.100', fg: 'sky.800' },
  neutral: { bg: 'slate.200', fg: 'slate.800' },
  successLight: { bg: 'green.50', fg: 'green.700', border: 'green.200' },
};

export interface BadgeProps extends BoxProps {
  text: string;
  variant?: BadgeVariant;
  /** node rendered before the text (icon, dot…) */
  icon?: React.ReactNode;
  textProps?: TextComponentProps;
}

export function Badge({ text, variant = 'success', icon, textProps, ...rest }: BadgeProps) {
  const v = VARIANTS[variant];
  return (
    <Box flexRow itemsCenter gap={1.5} py={1} px={3} rounded="full" bg={v.bg}
      border={v.border ? 1 : 0} borderColor={v.border} selfStart {...rest}>
      {icon}
      <Text fontSize={10} bold color={v.fg} numberOfLines={2} flexShrink {...textProps}>{text}</Text>
    </Box>
  );
}
