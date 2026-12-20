import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { Row, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface SynthWaveProps { active: boolean; bars?: number; height?: number; barWidth?: number; color?: ColorValue; /** 0.5..2, faster bars at higher pitch */ speed?: number }

/** Animated equaliser bars for TTS / voice / recording states. */
export function SynthWave({ active, bars = 5, height = 28, barWidth = 4, color, speed = 1 }: SynthWaveProps) {
  const t = usePropyTheme();
  const vals = useRef(Array.from({ length: bars }, () => new Animated.Value(0.25))).current;
  useEffect(() => {
    if (!active) { vals.forEach((v) => Animated.timing(v, { toValue: 0.25, duration: 200, useNativeDriver: true }).start()); return; }
    const loops = vals.map((v, i) => Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 0.4 + ((i * 37) % 60) / 100, duration: (260 + i * 60) / speed, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(v, { toValue: 0.2, duration: (260 + i * 60) / speed, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])));
    loops.forEach((l) => l.start()); return () => loops.forEach((l) => l.stop());
  }, [active, speed, vals]);
  return (
    <Row itemsCenter gap="1" h={`${height}px`}>
      {vals.map((v, i) => <Animated.View key={i} style={{ width: barWidth, height, borderRadius: barWidth, backgroundColor: color ?? t.primary, transform: [{ scaleY: v }] }} />)}
    </Row>
  );
}
