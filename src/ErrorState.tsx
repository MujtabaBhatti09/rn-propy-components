import React from 'react';
import { Box, BoxProps, Text, TouchableBox } from 'rn-propy-wind';

export interface ErrorStateProps extends BoxProps {
  /** message to show (extract it from your error yourself) */
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({ message, onRetry, retryLabel = 'Retry', ...rest }: ErrorStateProps) {
  return (
    <Box itemsCenter gap="3" mt="10" px="4" {...rest}>
      <Text textCenter color="red.700" fontSize={14}>{message}</Text>
      {onRetry && (
        <TouchableBox activeOpacity={0.7} onPress={onRetry} border={1} borderColor="slate.700" rounded="md" px="5" py="2">
          <Text bold color="slate.800">{retryLabel}</Text>
        </TouchableBox>
      )}
    </Box>
  );
}
