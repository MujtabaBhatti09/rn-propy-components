import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated } from 'react-native';
import { Row, Text } from 'rn-propy-wind';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export type IslandType = 'offline' | 'slow' | 'error' | 'success' | 'info' | 'loading';

export interface StatusIslandProps {
  /** null/undefined hides it */
  type?: IslandType | null;
  message?: string;
  /** auto hide (ms) for error/success/info; 0 = sticky. offline/slow/loading stay until type changes */
  autoHideMs?: number;
  onHide?: () => void;
  icon?: React.ReactNode;
}

const DEFAULT_MSG: Record<IslandType, string> = {
  offline: 'You are offline', slow: 'Slow connection…', error: 'Something went wrong', success: 'Done', info: '', loading: 'Loading…',
};

/**
 * Dynamic-Island style pill that drops from the top. Wire it to anything, e.g. NetInfo:
 * <StatusIsland type={isConnected ? null : 'offline'} />
 */
export function StatusIsland({ type, message, autoHideMs = 3500, onHide, icon }: StatusIslandProps) {
  const t = usePropyTheme();
  const insets = useInsets();
  const y = useRef(new Animated.Value(-120)).current;
  const [shown, setShown] = useState<IslandType | null>(null);
  useEffect(() => {
    if (!type) { Animated.timing(y, { toValue: -120, duration: 200, useNativeDriver: true }).start(() => setShown(null)); return; }
    setShown(type);
    Animated.spring(y, { toValue: 0, useNativeDriver: true, damping: 14 }).start();
    if (autoHideMs > 0 && ['error', 'success', 'info'].includes(type)) {
      const tm = setTimeout(() => Animated.timing(y, { toValue: -120, duration: 200, useNativeDriver: true }).start(() => { setShown(null); onHide?.(); }), autoHideMs);
      return () => clearTimeout(tm);
    }
  }, [type, message]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!shown) return null;
  const dot = { offline: t.danger, slow: t.warning, error: t.danger, success: t.success, info: t.primary, loading: t.primary }[shown];
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', top: insets.top + 6, alignSelf: 'center', zIndex: 9999, transform: [{ translateY: y }] }}>
      <Row bg="#000" rounded="full" px="4" py="2.5" itemsCenter gap="2" shadow="lg">
        {icon ?? (shown === 'loading' || shown === 'slow' ? <ActivityIndicator size="small" color={dot} /> : <Row w="8px" h="8px" rounded="full" bg={dot} />)}
        <Text color="white" fontSize={13} semibold>{message ?? DEFAULT_MSG[shown]}</Text>
      </Row>
    </Animated.View>
  );
}
