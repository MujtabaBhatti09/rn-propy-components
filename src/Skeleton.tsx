import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { Box, BoxProps } from 'rn-propy-wind';

export interface SkeletonProps extends BoxProps { width?: number | string; height?: number | string; radius?: number; color?: string }

/** Pulsing placeholder block. Compose several for loading layouts. */
export function Skeleton({ width = '100%', height = 16, radius = 8, color = '#E5E7EB', ...rest }: SkeletonProps) {
  const op = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(op, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(op, { toValue: 0.5, duration: 700, useNativeDriver: true }),
    ]));
    loop.start(); return () => loop.stop();
  }, [op]);
  const px = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);
  return <Box {...rest}><Animated.View style={{ opacity: op, width: px(width) as any, height: px(height) as any, borderRadius: radius, backgroundColor: color }} /></Box>;
}
