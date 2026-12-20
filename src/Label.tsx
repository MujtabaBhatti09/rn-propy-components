import React from 'react';
import { Row, Text, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface LabelProps { label: string; required?: boolean; hint?: string; color?: ColorValue; uppercase?: boolean }

export function Label({ label, required, hint, color, uppercase }: LabelProps) {
  const t = usePropyTheme();
  return (
    <Row itemsCenter gap="1">
      <Text fontSize={13} semibold color={color ?? t.text} fontFamily={t.boldFontFamily} uppercase={uppercase}>
        {label}{required ? <Text color={t.danger}> *</Text> : null}
      </Text>
      {hint ? <Text fontSize={10} color={t.placeholder}>({hint})</Text> : null}
    </Row>
  );
}
