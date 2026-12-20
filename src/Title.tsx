import React from 'react';
import { Row, Text, TextComponentProps, TouchableBox } from 'rn-propy-wind';

export interface TitleProps extends TextComponentProps {
  title: string;
  /** right-hand action, e.g. "See all" */
  actionLabel?: string;
  onActionPress?: () => void;
}

export function Title({ title, actionLabel, onActionPress, ...rest }: TitleProps) {
  return (
    <Row itemsCenter justifyBetween>
      <Text bold fontSize={18} color="slate.900" {...rest}>{title}</Text>
      {actionLabel && (
        <TouchableBox onPress={onActionPress}><Text fontSize={13} color="orange.500">{actionLabel}</Text></TouchableBox>
      )}
    </Row>
  );
}
