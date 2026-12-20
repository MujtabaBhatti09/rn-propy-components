import React, { useRef } from 'react';
import { Animated, Dimensions, ScrollViewProps } from 'react-native';
import { Box } from 'rn-propy-wind';

export interface CollapsibleHeaderProps extends ScrollViewProps {
  /** the hero / banner that shrinks */
  header: React.ReactNode;
  children: React.ReactNode;
  /** header height at rest (default: full screen) */
  maxHeight?: number;
  /** header height once collapsed */
  minHeight?: number;
  /** fade + scale content in as the header collapses (default true) */
  revealContent?: boolean;
}

/** Hero that collapses on scroll while content fades/scales in (RN Animated). */
export function CollapsibleHeader({ header, children, maxHeight = Dimensions.get('window').height, minHeight = 270, revealContent = true, ...scroll }: CollapsibleHeaderProps) {
  const y = useRef(new Animated.Value(0)).current;
  const d = maxHeight - minHeight;
  const h = y.interpolate({ inputRange: [0, d], outputRange: [maxHeight, minHeight], extrapolate: 'clamp' });
  const op = y.interpolate({ inputRange: [0, d], outputRange: [revealContent ? 0.3 : 1, 1], extrapolate: 'clamp' });
  const sc = y.interpolate({ inputRange: [0, d], outputRange: [revealContent ? 0.75 : 1, 1], extrapolate: 'clamp' });
  return (
    <Box flex1>
      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, height: h, overflow: 'hidden', zIndex: 1 }}>{header}</Animated.View>
      <Animated.ScrollView scrollEventThrottle={16} showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y } } }], { useNativeDriver: false })}
        contentContainerStyle={{ paddingTop: maxHeight }} {...scroll}>
        <Animated.View style={{ opacity: op, transform: [{ scale: sc }], minHeight: Dimensions.get('window').height - minHeight }}>{children}</Animated.View>
      </Animated.ScrollView>
    </Box>
  );
}
