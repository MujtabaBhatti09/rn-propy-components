import React from 'react';
import { Image, ImageSourcePropType } from 'react-native';
import { Box, Col, Text } from 'rn-propy-wind';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export interface HeroHeaderProps {
  title: string;
  subtitle?: string;
  image?: ImageSourcePropType;
  bg?: string;
  /** content in the rounded sheet below (forms on auth screens) */
  children?: React.ReactNode;
  minHeight?: number;
}

/** Coloured hero (title, subtitle, illustration) with a rounded white sheet below — welcome / auth screens. */
export function HeroHeader({ title, subtitle, image, bg, children, minHeight = 180 }: HeroHeaderProps) {
  const t = usePropyTheme();
  const insets = useInsets();
  return (
    <Box flex1 bg={bg ?? t.primaryLight}>
      <Col itemsCenter px={6} pb={6} gap={2} style={{ paddingTop: insets.top + 24, minHeight }}>
        {image ? <Image source={image} resizeMode="contain" style={{ width: 160, height: 120 }} /> : null}
        <Text bold fontSize={24} textCenter color={t.text}>{title}</Text>
        {subtitle ? <Text fontSize={14} textCenter color={t.muted}>{subtitle}</Text> : null}
      </Col>
      <Box flex1 bg={t.surface} roundedT="3xl" px={5} pt={6} style={{ paddingBottom: insets.bottom + 16 }}>{children}</Box>
    </Box>
  );
}
