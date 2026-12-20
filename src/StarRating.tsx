import React from 'react';
import { Box, BoxProps, Text, type ColorValue } from 'rn-propy-wind';

export interface StarRatingProps extends BoxProps {
  /** e.g. 3.5 */
  rating: number;
  maxStars?: number;
  starSize?: number;
  activeColor?: ColorValue;
  inactiveColor?: ColorValue;
  spacing?: number;
}

/** Partial-fill stars with no native dependencies (clipped text glyphs). */
export function StarRating({ rating, maxStars = 5, starSize = 24, activeColor = '#FF8D28', inactiveColor = '#CCCCCC', spacing = 2, ...rest }: StarRatingProps) {
  const value = Math.min(Math.max(rating, 0), maxStars);
  const full = Math.floor(value);
  const part = value - full;
  const slot = starSize + spacing;
  const filledWidth = full * slot + part * starSize;
  const width = maxStars * slot - spacing;
  const row = (color: string) => (
    <Box flexRow w={`${width}px`} style={{ gap: spacing }}>
      {Array.from({ length: maxStars }, (_, i) => (
        <Text key={i} w={`${starSize}px`} textCenter fontSize={starSize * 0.9} lineHeight={starSize} color={color}>★</Text>
      ))}
    </Box>
  );
  return (
    <Box w={`${width}px`} h={`${starSize}px`} {...rest}>
      {row(inactiveColor)}
      <Box absolute style={{ top: 0, left: 0 }} h={`${starSize}px`} w={`${filledWidth}px`} overflow="hidden">{row(activeColor)}</Box>
    </Box>
  );
}
