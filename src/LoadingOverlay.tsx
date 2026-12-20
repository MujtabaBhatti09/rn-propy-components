import React from 'react';
import { ActivityIndicator } from 'react-native';
import { Box, Text, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface LoadingOverlayProps { visible: boolean; message?: string; backdrop?: string; textColor?: ColorValue; children?: React.ReactNode }

/** Full-screen blocking spinner (language switch, recognizing, logging out…). */
export function LoadingOverlay({ visible, message, backdrop = 'rgba(0,0,0,0.6)', textColor = '#fff', children }: LoadingOverlayProps) {
  const t = usePropyTheme();
  if (!visible) return null;
  return (
    <Box absolute style={{ top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }} bg={backdrop} itemsCenter justifyCenter gap="3" px="8">
      <ActivityIndicator size="large" color={t.primary} />
      {message ? <Text color={textColor} textCenter fontSize={14}>{message}</Text> : null}
      {children}
    </Box>
  );
}
