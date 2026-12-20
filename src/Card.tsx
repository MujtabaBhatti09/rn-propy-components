import React from 'react';
import { Box, BoxProps, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface CardProps extends BoxProps {
  onPress?: () => void;
  /** gradient background (needs react-native-linear-gradient) */
  gradient?: string[];
  gradientAngle?: number;
  /** 'elevated' (shadow), 'outline' (border), 'flat' */
  variant?: 'elevated' | 'outline' | 'flat';
  children?: React.ReactNode;
}

let LG: any;
const getLG = () => { if (LG === undefined) { try { LG = require('react-native-linear-gradient').default; } catch { LG = null; } } return LG; };

/** Surface container: elevated / outline / flat, optional press and gradient. */
export function Card({ onPress, gradient, gradientAngle = 135, variant = 'elevated', children, ...rest }: CardProps) {
  const t = usePropyTheme();
  const look: BoxProps = { bg: t.surface, rounded: '2xl', p: 4, overflow: 'hidden',
    ...(variant === 'elevated' ? { shadow: 'md' } : variant === 'outline' ? { border: 1, borderColor: t.border } : {}) };
  const G = gradient ? getLG() : null;
  const inner = G ? <G colors={gradient} useAngle angle={gradientAngle} style={{ flex: 1, margin: -16, padding: 16 }}>{children}</G> : children;
  return onPress
    ? <TouchableBox activeOpacity={0.85} onPress={onPress} {...(look as any)} {...(rest as any)}>{inner}</TouchableBox>
    : <Box {...look} {...rest}>{inner}</Box>;
}
