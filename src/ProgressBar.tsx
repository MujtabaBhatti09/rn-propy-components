import { resolveColor } from 'rn-propy-wind';
import React, { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { Box, Col, Row, Text, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface ProgressBarProps {
  /** 0..1 */
  value: number;
  height?: number;
  color?: ColorValue;
  trackColor?: ColorValue;
  animated?: boolean;
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({ value, height = 8, color, trackColor, animated = true, label, showPercent }: ProgressBarProps) {
  const t = usePropyTheme();
  const v = Math.max(0, Math.min(1, value || 0));
  const a = useRef(new Animated.Value(v)).current;
  useEffect(() => { animated ? Animated.timing(a, { toValue: v, duration: 400, useNativeDriver: false }).start() : a.setValue(v); }, [v, animated, a]);
  return (
    <Col gap="1">
      {label || showPercent ? <Row justifyBetween>{label ? <Text fontSize={12} color={t.muted}>{label}</Text> : <Box />}{showPercent ? <Text fontSize={12} bold color={t.text}>{Math.round(v * 100)}%</Text> : null}</Row> : null}
      <Box h={`${height}px`} rounded="full" bg={trackColor ?? t.inputBg} overflow="hidden">
        <Animated.View style={{ height: '100%', borderRadius: height, backgroundColor: resolveColor(color) ?? t.primary, width: a.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
      </Box>
    </Col>
  );
}

const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + (m || 0); };

/** 0..1 progress through a shift window ("09:00"–"17:00"), overnight shifts supported. Pass `now` to test. */
export function shiftProgress(start: string, end: string, now = new Date()) {
  const s = toMin(start); let e = toMin(end); let n = now.getHours() * 60 + now.getMinutes();
  if (e <= s) { e += 1440; if (n < s) n += 1440; }
  return Math.max(0, Math.min(1, (n - s) / (e - s)));
}

export interface ShiftProgressProps extends Omit<ProgressBarProps, 'value'> { shiftStart: string; shiftEnd: string; /** refresh interval ms */ tick?: number }

/** Live shift progress bar with start/end labels. */
export function ShiftProgress({ shiftStart, shiftEnd, tick = 60000, ...bar }: ShiftProgressProps) {
  const t = usePropyTheme();
  const [p, setP] = useState(() => shiftProgress(shiftStart, shiftEnd));
  useEffect(() => { setP(shiftProgress(shiftStart, shiftEnd)); const i = setInterval(() => setP(shiftProgress(shiftStart, shiftEnd)), tick); return () => clearInterval(i); }, [shiftStart, shiftEnd, tick]);
  return (
    <Col gap="1">
      <ProgressBar value={p} {...bar} />
      <Row justifyBetween><Text fontSize={11} color={t.muted}>{shiftStart}</Text><Text fontSize={11} color={t.muted}>{shiftEnd}</Text></Row>
    </Col>
  );
}
