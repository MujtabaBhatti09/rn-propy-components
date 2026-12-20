import React, { useState } from 'react';
import { ActivityIndicator, Image, ImageBackground, ImageProps, ImageSourcePropType, LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { Box, BoxProps } from 'rn-propy-wind';

export interface SmartImageProps extends Omit<ImageProps, 'source'> {
  source: ImageSourcePropType | string;
  /** shown while loading (pick by shape with an object) */
  placeholder?: ImageSourcePropType | { landscape?: ImageSourcePropType; portrait?: ImageSourcePropType; square?: ImageSourcePropType };
  /** shown when loading fails */
  fallback?: ImageSourcePropType;
  showSpinner?: boolean;
  containerProps?: BoxProps;
}

const src = (s: ImageSourcePropType | string) => (typeof s === 'string' ? { uri: s } : s);

/** Image with loading placeholder (shape-aware), spinner and error fallback. */
export function SmartImage({ source, placeholder, fallback, showSpinner, style, containerProps, onLoad, onError, ...rest }: SmartImageProps) {
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading');
  const [box, setBox] = useState({ w: 0, h: 0 });
  const ph = placeholder && !('uri' in (placeholder as any)) && typeof placeholder === 'object' && ('landscape' in placeholder || 'portrait' in placeholder || 'square' in placeholder)
    ? (box.w > box.h * 1.1 ? (placeholder as any).landscape : box.h > box.w * 1.1 ? (placeholder as any).portrait : (placeholder as any).square) ?? (placeholder as any).square
    : placeholder;
  const flat = StyleSheet.flatten(style) || {};
  return (
    <View style={[{ overflow: 'hidden' }, flat as any]} onLayout={(e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      <Box flex1 {...containerProps}>
        {state !== 'ok' && ph ? <Image source={ph} resizeMode="cover" style={StyleSheet.absoluteFill} /> : null}
        {state === 'error' && fallback ? <Image source={fallback} resizeMode="cover" style={StyleSheet.absoluteFill} /> : null}
        {state !== 'error' ? (
          <Image {...rest} source={src(source)} style={[StyleSheet.absoluteFill, { opacity: state === 'ok' ? 1 : 0 }]}
            onLoad={(e) => { setState('ok'); onLoad?.(e); }} onError={(e) => { setState('error'); onError?.(e); }} />
        ) : null}
        {state === 'loading' && showSpinner ? <Box absolute style={{ top: 0, left: 0, right: 0, bottom: 0 }} itemsCenter justifyCenter><ActivityIndicator /></Box> : null}
      </Box>
    </View>
  );
}

export interface ImageBoxProps extends BoxProps { source: ImageSourcePropType | string; overlay?: string; resizeMode?: ImageProps['resizeMode']; children?: React.ReactNode }

/** Box with a background image and optional colour overlay. */
export function ImageBox({ source, overlay, resizeMode = 'cover', children, ...box }: ImageBoxProps) {
  return (
    <Box overflow="hidden" {...box}>
      <ImageBackground source={src(source)} resizeMode={resizeMode} style={{ flex: 1 }}>
        {overlay ? <View style={[StyleSheet.absoluteFill, { backgroundColor: overlay }]} /> : null}
        {children}
      </ImageBackground>
    </Box>
  );
}
