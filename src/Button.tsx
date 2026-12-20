import React from 'react';
import { ActivityIndicator, Image, ImageSourcePropType } from 'react-native';
import { Row, Text, TextComponentProps, TouchableBox, TouchableBoxProps } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export type ButtonVariant = 'primary' | 'primaryLight' | 'secondary' | 'outline' | 'outlineDark' | 'danger' | 'gray' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIcon = React.ReactElement | ImageSourcePropType | null | undefined;

export interface ButtonProps extends TouchableBoxProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ButtonIcon;
  rightIcon?: ButtonIcon;
  loading?: boolean;
  fullWidth?: boolean;
  textProps?: TextComponentProps;
}

const SIZES = { sm: { py: '7px', px: '14px', fs: 12 }, md: { py: '11px', px: '20px', fs: 14 }, lg: { py: '15px', px: '28px', fs: 16 } } as const;

export function Button({ title, variant = 'primary', size = 'md', leftIcon, rightIcon, loading, fullWidth, disabled, textProps, ...rest }: ButtonProps) {
  const t = usePropyTheme();
  const v: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
    primary: { bg: t.primary, fg: '#fff', border: t.primary },
    primaryLight: { bg: t.primaryLight, fg: t.primary, border: t.primaryLight },
    secondary: { bg: t.surface, fg: t.text, border: t.surface },
    outline: { bg: 'transparent', fg: t.primary, border: t.primary },
    outlineDark: { bg: 'transparent', fg: t.text, border: t.text },
    danger: { bg: t.danger, fg: '#fff', border: t.danger },
    gray: { bg: '#B3B3B3', fg: '#fff', border: '#B3B3B3' },
    ghost: { bg: 'transparent', fg: t.text, border: 'transparent' },
  };
  const c = v[variant], s = SIZES[size];
  const icon = (i: ButtonIcon) =>
    !i ? null : React.isValidElement(i) ? i : <Image source={i as ImageSourcePropType} style={{ width: 20, height: 20 }} resizeMode="contain" />;
  const off = disabled || loading;
  return (
    <TouchableBox activeOpacity={0.8} disabled={off} flexRow itemsCenter justifyCenter gap="2"
      py={s.py} px={s.px} rounded={`${t.radius}px` as any} bg={c.bg} border={1.5} borderColor={c.border}
      opacity={off ? 0.5 : 1} {...(fullWidth ? { w: '100%' } : {})} {...rest}>
      {loading ? <ActivityIndicator size="small" color={c.fg} /> : (
        <Row itemsCenter justifyCenter gap="2" flexShrink>
          {icon(leftIcon)}
          <Text numberOfLines={1} fontSize={s.fs} lineHeight={Math.ceil(s.fs * 1.4)} semibold color={c.fg}
            fontFamily={t.boldFontFamily} {...textProps}>{title}</Text>
          {icon(rightIcon)}
        </Row>
      )}
    </TouchableBox>
  );
}
