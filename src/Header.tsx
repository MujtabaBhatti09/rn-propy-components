import React from 'react';
import { Box, BoxProps, Row, Text, TextComponentProps, TouchableBox, type ColorValue } from 'rn-propy-wind';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export interface HeaderProps extends Omit<BoxProps, "left" | "right"> {
  title?: string;
  subtitle?: string;
  titleProps?: TextComponentProps;
  /** show back arrow; called on press */
  onBack?: () => void;
  backIcon?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** center the title (iOS style) */
  centerTitle?: boolean;
  /** add top safe-area padding (default true) */
  safeTop?: boolean;
  color?: ColorValue;
}

export function Header({ title, subtitle, titleProps, onBack, backIcon, left, right, centerTitle, safeTop = true, color, bg, ...rest }: HeaderProps) {
  const t = usePropyTheme();
  const insets = useInsets();
  const fg = color ?? t.text;
  const back = onBack ? (
    <TouchableBox hitSlop={10} onPress={onBack} p="1">{backIcon ?? <Text fontSize={24} color={fg}>‹</Text>}</TouchableBox>
  ) : null;
  return (
    <Box bg={bg ?? t.surface} px="4" pb="3" style={{ paddingTop: (safeTop ? insets.top : 0) + 12 }} {...rest}>
      <Row itemsCenter gap="3" minH="40px">
        {back}{left}
        <Box flex1 itemsCenter={centerTitle}>
          {title ? <Text bold fontSize={18} color={fg} numberOfLines={1} {...titleProps}>{title}</Text> : null}
          {subtitle ? <Text fontSize={12} color={t.muted} numberOfLines={1}>{subtitle}</Text> : null}
        </Box>
        {right ?? (centerTitle && (back || left) ? <Box w="32px" /> : null)}
      </Row>
    </Box>
  );
}
