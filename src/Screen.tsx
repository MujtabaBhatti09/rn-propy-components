import React from 'react';
import { RefreshControl } from 'react-native';
import { Box, BoxProps, ScrollBox, ScrollBoxProps } from 'rn-propy-wind';
import { KeyboardView } from './KeyboardView';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export interface ScreenProps extends ScrollBoxProps {
  children?: React.ReactNode;
  /** scrollable body (default true) */
  scroll?: boolean;
  /** wrap in KeyboardView */
  keyboard?: boolean;
  keyboardOffset?: number;
  /** element above content (e.g. <Header/>) — not scrolled */
  header?: React.ReactNode;
  /** element pinned at the bottom (CTA button) */
  stickyBottom?: React.ReactNode;
  /** pull-to-refresh */
  refreshing?: boolean;
  onRefresh?: () => void;
  safeTop?: boolean;
  safeBottom?: boolean;
  contentProps?: BoxProps;
}

/** Page wrapper: safe areas, optional scroll + keyboard avoidance, header, sticky bottom, pull-to-refresh. */
export function Screen({ children, scroll = true, keyboard, keyboardOffset, header, stickyBottom, refreshing, onRefresh,
  safeTop, safeBottom = true, contentProps, bg, ...scrollProps }: ScreenProps) {
  const t = usePropyTheme();
  const insets = useInsets();
  const content = scroll ? (
    <ScrollBox flex1 keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
      refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={t.primary} colors={[t.primary]} /> : undefined}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: stickyBottom ? 16 : (safeBottom ? insets.bottom : 0) + 16 }} {...scrollProps}>
      <Box px={4} pt={4} gap={4} {...contentProps}>{children}</Box>
    </ScrollBox>
  ) : <Box flex1 px={4} pt={4} {...contentProps}>{children}</Box>;
  const body = (
    <Box flex1 bg={bg ?? t.surface} style={{ paddingTop: safeTop ? insets.top : 0 }}>
      {header}
      {content}
      {stickyBottom ? <Box px={4} pt={3} style={{ paddingBottom: (safeBottom ? insets.bottom : 0) + 12 }}>{stickyBottom}</Box> : null}
    </Box>
  );
  return keyboard ? <KeyboardView offset={keyboardOffset}>{body}</KeyboardView> : body;
}
