import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { Animated, Dimensions, PanResponder, Pressable, StyleSheet } from 'react-native';
import { Box } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface BottomSheetHandle { open: () => void; expand: () => void; collapse: () => void; close: () => void }

export interface BottomSheetProps {
  /** collapsed height (px) */
  minHeight: number;
  /** expanded height (px) */
  maxHeight: number;
  /** open on mount (default true) */
  autoOpen?: boolean;
  /** show dimmed backdrop; tapping it closes */
  backdrop?: boolean;
  onClose?: () => void;
  onSnap?: (state: 'collapsed' | 'expanded') => void;
  renderHandle?: () => React.ReactNode;
  children?: React.ReactNode;
}

/** Draggable two-snap sheet (PanResponder + Animated, no gesture-handler/Reanimated). */
export const BottomSheet = forwardRef<BottomSheetHandle, BottomSheetProps>(function BottomSheet(
  { minHeight, maxHeight, autoOpen = true, backdrop, onClose, onSnap, renderHandle, children }, ref) {
  const t = usePropyTheme();
  const H = Dimensions.get('window').height;
  const collapsedY = maxHeight - minHeight; // translateY when collapsed
  const y = useRef(new Animated.Value(maxHeight)).current; // fully hidden
  const cur = useRef(maxHeight);
  const to = (v: number, cb?: () => void) => { cur.current = v; Animated.spring(y, { toValue: v, useNativeDriver: true, damping: 20, stiffness: 180 }).start(cb); };
  const api: BottomSheetHandle = {
    open: () => { to(collapsedY); onSnap?.('collapsed'); },
    expand: () => { to(0); onSnap?.('expanded'); },
    collapse: () => { to(collapsedY); onSnap?.('collapsed'); },
    close: () => to(maxHeight, onClose),
  };
  useImperativeHandle(ref, () => api);
  useEffect(() => { if (autoOpen) api.open(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const start = useRef(0);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 5,
    onPanResponderGrant: () => { start.current = cur.current; },
    onPanResponderMove: (_, g) => y.setValue(Math.max(0, Math.min(maxHeight, start.current + g.dy))),
    onPanResponderRelease: (_, g) => {
      const pos = start.current + g.dy;
      if (g.vy > 1.4 || pos > collapsedY + minHeight / 2) return api.close();
      if (g.vy < -0.5 || pos < collapsedY / 2) return api.expand();
      api.collapse();
    },
  })).current;
  const fade = y.interpolate({ inputRange: [0, maxHeight], outputRange: [1, 0], extrapolate: 'clamp' });
  return (
    <>
      {backdrop ? <Animated.View pointerEvents="box-none" style={[StyleSheet.absoluteFill, { opacity: fade, backgroundColor: 'rgba(0,0,0,0.35)' }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={api.close} /></Animated.View> : null}
      <Animated.View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: Math.min(maxHeight, H), transform: [{ translateY: y }] }}>
        <Box flex1 bg={t.surface} roundedT="3xl" shadow="xl">
          <Box {...pan.panHandlers} py="3" itemsCenter>
            {renderHandle ? renderHandle() : <Box w="44px" h="5px" rounded="full" bg={t.border} />}
          </Box>
          <Box flex1>{children}</Box>
        </Box>
      </Animated.View>
    </>
  );
});
