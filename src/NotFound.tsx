import React from 'react';
import { Box, BoxProps, Text } from 'rn-propy-wind';

export interface NotFoundProps extends BoxProps {
  title?: string;
  message?: string;
  /** illustration / icon above the title */
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

/** Empty / not-found state. */
export function NotFound({ title = 'Nothing here', message, icon, action, ...rest }: NotFoundProps) {
  return (
    <Box flex1 itemsCenter justifyCenter gap={2} p={6} {...rest}>
      {icon}
      <Text bold fontSize={16}>{title}</Text>
      {message ? <Text textCenter color="slate.500" fontSize={13}>{message}</Text> : null}
      {action}
    </Box>
  );
}
