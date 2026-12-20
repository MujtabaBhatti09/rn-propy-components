import React from 'react';
import { Box, Text, type ColorValue } from 'rn-propy-wind';

export interface ScrollFadeProps { color?: ColorValue; arrowColor?: ColorValue; height?: number; steps?: number; showArrow?: boolean }

/** "More below" hint: stacked strips fading to `color` (no gradient lib), plus an arrow. Place absolutely at the bottom of a scroll area. */
export function ScrollFade({ color = '#ffffff', arrowColor = '#9CA3AF', height = 48, steps = 8, showArrow = true }: ScrollFadeProps) {
  return (
    <Box absolute pointerEvents="none" style={{ left: 0, right: 0, bottom: 0, height }} itemsCenter justifyEnd>
      <Box absolute style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
        {Array.from({ length: steps }, (_, i) => <Box key={i} flex1 bg={color} opacity={(i + 1) / steps} />)}
      </Box>
      {showArrow ? <Text color={arrowColor} fontSize={16} mb="1">⌄</Text> : null}
    </Box>
  );
}
