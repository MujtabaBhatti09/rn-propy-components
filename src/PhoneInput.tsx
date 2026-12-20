import React from 'react';
import { TextInput } from 'react-native';
import { Col, Row, Text } from 'rn-propy-wind';
import { Label } from './Label';
import { Select, SelectOption } from './Select';
import { usePropyTheme } from './theme';

export interface Country { name: string; code: string; iso?: string }
export const DEFAULT_COUNTRIES: Country[] = [
  { name: 'Pakistan', code: '+92', iso: 'PK' }, { name: 'United States', code: '+1', iso: 'US' },
  { name: 'United Kingdom', code: '+44', iso: 'GB' }, { name: 'India', code: '+91', iso: 'IN' },
  { name: 'UAE', code: '+971', iso: 'AE' }, { name: 'Saudi Arabia', code: '+966', iso: 'SA' },
];

export interface PhoneValue { countryCode: string; number: string }

export interface PhoneInputProps {
  value: PhoneValue;
  onChange: (v: PhoneValue) => void;
  countries?: Country[];
  label?: string;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  error?: string;
  disabled?: boolean;
}

/** Country-code picker + digits-only number. Single country → code is shown as a fixed prefix. */
export function PhoneInput({ value, onChange, countries = DEFAULT_COUNTRIES, label, required, placeholder = '3001234567', maxLength = 10, error, disabled }: PhoneInputProps) {
  const t = usePropyTheme();
  const opts: SelectOption<string>[] = countries.map((c) => ({ label: `${c.name} (${c.code})`, value: c.code }));
  return (
    <Col gap={1.5}>
      {label ? <Label label={label} required={required} /> : null}
      <Row gap={2} itemsCenter>
        <Col w="110px">
          {countries.length > 1 ? (
            <Select options={opts} value={value.countryCode} disabled={disabled} searchable
              onChange={(code) => onChange({ ...value, countryCode: code })} />
          ) : (
            <Text px={3} py={4} rounded={`${t.radius}px` as any} bg={t.inputBg} textCenter color={t.text}>{countries[0]?.code}</Text>
          )}
        </Col>
        <TextInput value={value.number} editable={!disabled} keyboardType="phone-pad" maxLength={maxLength} placeholder={placeholder}
          placeholderTextColor={t.placeholder}
          onChangeText={(n) => onChange({ ...value, number: n.replace(/\D/g, '') })}
          style={{ flex: 1, padding: 15, borderRadius: t.radius, backgroundColor: error ? t.errorBg : t.inputBg, borderWidth: 1,
            borderColor: error ? t.danger : t.inputBg, color: t.text, fontSize: 14 }} />
      </Row>
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
    </Col>
  );
}
