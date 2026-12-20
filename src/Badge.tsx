import React from 'react';
import { Box, BoxProps, Text, TextComponentProps } from 'rn-propy-wind';
import { PropyTheme, usePropyTheme } from './theme';

/** Colours of one Badge variant. Each accepts an rn-propy-wind token ('violet.600') or any colour ('#7C3AED'). */
export interface BadgeVariantStyle {
  bg: string;
  fg: string;
  border?: string;
}

export type BuiltInBadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

/** A built-in variant, or the name of one registered with `<PropyThemeProvider theme={{ badgeVariants }}>`. */
export type BadgeVariant = BuiltInBadgeVariant | (string & {});

const builtInVariants = (theme: PropyTheme): Record<BuiltInBadgeVariant, BadgeVariantStyle> => ({
  primary: { bg: theme.primary, fg: 'white' },
  secondary: { bg: 'slate.700', fg: 'white' },
  success: { bg: 'green.600', fg: 'white' },
  warning: { bg: 'amber.400', fg: 'amber.950' },
  danger: { bg: 'red.600', fg: 'white' },
  info: { bg: 'sky.600', fg: 'white' },
  neutral: { bg: 'slate.200', fg: 'slate.800' },
});

const warned = new Set<string>();

export interface BadgeProps extends BoxProps {
  text: string;
  /** Built-in variant, or a custom one registered in `PropyThemeProvider` under `badgeVariants`. */
  variant?: BadgeVariant;
  /** node rendered before the text (icon, dot…) */
  icon?: React.ReactNode;
  textProps?: TextComponentProps;
}

export function Badge({ text, variant = 'success', icon, textProps, ...rest }: BadgeProps) {
  const theme = usePropyTheme();
  const builtIn = builtInVariants(theme) as Record<string, BadgeVariantStyle>;
  // Custom variants win, so registering a built-in name restyles it.
  let v = theme.badgeVariants?.[variant] ?? builtIn[variant];
  if (!v) {
    if (__DEV__ && !warned.has(variant)) {
      warned.add(variant);
      console.warn(`[rn-propy-components] Badge variant "${variant}" is not registered. Add it to PropyThemeProvider theme.badgeVariants. Falling back to "neutral".`);
    }
    v = builtIn.neutral;
  }
  return (
    <Box flexRow itemsCenter gap="1.5" py="1" px="3" rounded="full" bg={v.bg}
      border={v.border ? 1 : 0} borderColor={v.border} selfStart {...rest}>
      {icon}
      <Text fontSize={10} bold color={v.fg} numberOfLines={2} flexShrink {...textProps}>{text}</Text>
    </Box>
  );
}
