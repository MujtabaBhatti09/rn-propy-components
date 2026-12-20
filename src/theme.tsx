import React, { createContext, useContext } from 'react';
import type { BadgeVariantStyle } from './Badge';

export interface PropyTheme {
  primary: string;
  primaryLight: string;
  danger: string;
  success: string;
  warning: string;
  text: string;
  muted: string;
  placeholder: string;
  surface: string;
  inputBg: string;
  border: string;
  errorBg: string;
  fontFamily?: string;
  boldFontFamily?: string;
  radius: number;
  /** Your own Badge variants by name: { vip: { bg: 'violet.600', fg: 'white' } }. Use with <Badge variant="vip" />. */
  badgeVariants?: Record<string, BadgeVariantStyle>;
}

export const defaultTheme: PropyTheme = {
  primary: '#FF8D28', primaryLight: '#FFE8D4', danger: '#C10007', success: '#16A34A', warning: '#F59E0B',
  text: '#111111', muted: '#6B7280', placeholder: '#9CA3AF', surface: '#FFFFFF', inputBg: '#F5F5F5',
  border: '#E5E7EB', errorBg: '#FFE0E0', radius: 12,
};

const Ctx = createContext<PropyTheme>(defaultTheme);

/** Wrap your app once to re-brand every component: <PropyThemeProvider theme={{ primary: '#0a7' }}> */
export function PropyThemeProvider({ theme, children }: { theme?: Partial<PropyTheme>; children: React.ReactNode }) {
  const parent = useContext(Ctx);
  const badgeVariants = { ...parent.badgeVariants, ...theme?.badgeVariants };
  return <Ctx.Provider value={{ ...parent, ...theme, badgeVariants }}>{children}</Ctx.Provider>;
}

export const usePropyTheme = () => useContext(Ctx);
