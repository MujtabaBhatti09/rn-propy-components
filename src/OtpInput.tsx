import React, { useRef, useState } from 'react';
import { TextInput } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { Label } from './Label';
import { usePropyTheme } from './theme';

export interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (code: string) => void;
  /** fires once every cell is filled */
  onComplete?: (code: string) => void;
  label?: string;
  required?: boolean;
  error?: string;
  secure?: boolean;
  autoFocus?: boolean;
  cellSize?: number;
}

/** OTP / PIN boxes backed by one hidden TextInput (SMS autofill works, no extra lib). */
export function OtpInput({ length = 6, value, onChange, onComplete, label, required, error, secure, autoFocus, cellSize = 48 }: OtpInputProps) {
  const t = usePropyTheme();
  const [inner, setInner] = useState('');
  const [focused, setFocused] = useState(false);
  const ref = useRef<any>(null);
  const code = value ?? inner;
  const set = (v: string) => {
    const clean = v.replace(/\D/g, '').slice(0, length);
    if (value === undefined) setInner(clean);
    onChange?.(clean);
    if (clean.length === length) { onComplete?.(clean); ref.current?.blur(); }
  };
  return (
    <Col gap="2">
      {label ? <Label label={label} required={required} /> : null}
      <TouchableBox activeOpacity={1} onPress={() => ref.current?.focus()}>
        <Row gap="2" justifyBetween>
          {Array.from({ length }, (_, i) => {
            const active = focused && (i === code.length || (i === length - 1 && code.length === length));
            const ch = code[i];
            return (
              <Box key={i} w={`${cellSize}px`} h={`${cellSize}px`} rounded={`${t.radius}px` as any} itemsCenter justifyCenter border={1.5}
                bg={error ? t.errorBg : t.inputBg} borderColor={error ? t.danger : active ? t.primary : t.inputBg}>
                <Text fontSize={20} bold color={t.text}>{ch ? (secure ? '•' : ch) : active ? '|' : ''}</Text>
              </Box>
            );
          })}
        </Row>
      </TouchableBox>
      <TextInput ref={ref} value={code} onChangeText={set} maxLength={length} keyboardType="number-pad"
        textContentType="oneTimeCode" autoComplete="sms-otp" autoFocus={autoFocus}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
    </Col>
  );
}
