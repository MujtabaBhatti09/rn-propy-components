import React from 'react';
import { Row, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface RatingInputProps { value: number; onChange: (v: number) => void; max?: number; size?: number; activeColor?: ColorValue; inactiveColor?: ColorValue; disabled?: boolean }

/** Tappable stars (whole numbers). For display-only partial stars use StarRating. */
export function RatingInput({ value, onChange, max = 5, size = 36, activeColor, inactiveColor = '#D1D5DB', disabled }: RatingInputProps) {
  const t = usePropyTheme();
  return (
    <Row gap="2" justifyCenter>
      {Array.from({ length: max }, (_, i) => (
        <TouchableBox key={i} disabled={disabled} hitSlop={6} onPress={() => onChange(i + 1)} accessibilityLabel={`${i + 1} star`}>
          <Text fontSize={size} lineHeight={size * 1.1} color={i < value ? activeColor ?? t.primary : inactiveColor}>★</Text>
        </TouchableBox>
      ))}
    </Row>
  );
}
