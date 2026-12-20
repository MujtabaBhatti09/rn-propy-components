import React from 'react';
import { Box, BoxProps } from 'rn-propy-wind';

export function Divider({ color = 'slate.200', thickness = 1, vertical, ...rest }: BoxProps & { color?: string; thickness?: number; vertical?: boolean }) {
  return <Box bg={color} {...(vertical ? { w: `${thickness}px`, selfStretch: true } : { h: `${thickness}px`, w: '100%' })} {...rest} />;
}
