import React, { forwardRef, useState } from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { Box, BoxProps, Text, TouchableBox } from 'rn-propy-wind';
import { Label } from './Label';
import { usePropyTheme } from './theme';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  /** element on the left (icon) */
  left?: React.ReactNode;
  /** element on the right */
  right?: React.ReactNode;
  /** secure entry with a show/hide toggle */
  password?: boolean;
  /** custom show/hide toggle renderer */
  renderPasswordToggle?: (visible: boolean) => React.ReactNode;
  /** textarea mode */
  multiline?: boolean;
  /** hard character limit */
  maxLength?: number;
  disabled?: boolean;
  containerProps?: BoxProps;
  fieldProps?: BoxProps;
  inputStyle?: TextInputProps['style'];
}

/** Text field with label, icons, password toggle, textarea mode and error state. */
export const Input = forwardRef<React.ComponentRef<typeof TextInput>, InputProps>(function Input(
  { label, required, hint, error, left, right, password, renderPasswordToggle, multiline, disabled,
    containerProps, fieldProps, inputStyle, placeholder, ...rest }, ref) {
  const t = usePropyTheme();
  const [visible, setVisible] = useState(false);
  return (
    <Box w="100%" gap="1.5" {...containerProps}>
      {label ? <Label label={label} required={required} hint={hint} /> : null}
      <Box flexRow itemsCenter={!multiline} gap="3" px="4" py={multiline ? 3 : 2.5} rounded={`${t.radius}px` as any}
        bg={error ? t.errorBg : disabled ? '#EFEFEF' : t.inputBg} border={1} borderColor={error ? t.danger : t.inputBg} {...fieldProps}>
        {left}
        <TextInput
          ref={ref}
          placeholder={placeholder ?? label}
          placeholderTextColor={t.placeholder}
          editable={!disabled}
          secureTextEntry={password && !visible}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          allowFontScaling={false}
          style={[{ flex: 1, fontSize: 14, color: t.text, paddingVertical: multiline ? 0 : 6, includeFontPadding: false,
            fontFamily: t.fontFamily, minHeight: multiline ? 90 : undefined }, inputStyle]}
          {...rest}
        />
        {password ? (
          <TouchableBox hitSlop={10} onPress={() => setVisible((v) => !v)}>
            {renderPasswordToggle ? renderPasswordToggle(visible) : <Text fontSize={12} color={t.muted}>{visible ? 'Hide' : 'Show'}</Text>}
          </TouchableBox>
        ) : right}
      </Box>
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
    </Box>
  );
});

export const TextArea = forwardRef<React.ComponentRef<typeof TextInput>, Omit<InputProps, 'multiline' | 'password'>>(function TextArea(p, ref) {
  return <Input ref={ref} multiline numberOfLines={6} {...p} />;
});
