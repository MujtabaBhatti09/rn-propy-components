import React from 'react';
import { Box, BoxProps, type ColorValue } from 'rn-propy-wind';

export function Divider({ color = 'slate.200', thickness = 1, vertical, ...rest }: BoxProps & { color?: ColorValue; thickness?: number; vertical?: boolean }) {
  return <Box bg={color} {...(vertical ? { w: `${thickness}px`, selfStretch: true } : { h: `${thickness}px`, w: '100%' })} {...rest} />;
}
