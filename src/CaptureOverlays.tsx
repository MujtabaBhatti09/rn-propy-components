import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { Box, Text } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

const SHADE = 'rgba(0,0,0,0.55)';

export interface OvalOverlayProps { detected: boolean; widthRatio?: number; aspect?: number; label?: string; activeColor?: string }

/** Dark mask with an oval cut-out for selfie / face capture. Put it over your camera view. */
export function OvalOverlay({ detected, widthRatio = 0.72, aspect = 1.3, label, activeColor }: OvalOverlayProps) {
  const t = usePropyTheme();
  const { width, height } = useWindowDimensions();
  const w = width * widthRatio, h = w * aspect;
  const big = Math.max(width, height) * 2; // huge border draws the mask around the oval
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <View style={{ width: w + big * 2, height: h + big * 2, borderRadius: (w + big * 2) / 2, borderWidth: big, borderColor: SHADE, transform: [{ scaleY: (h + big * 2) / (w + big * 2) }], position: 'absolute' }} />
      <View style={{ width: w, height: h, borderRadius: w, borderWidth: 3, borderColor: detected ? activeColor ?? t.success : 'rgba(255,255,255,0.85)' }} />
      {label ? <Text absolute style={{ bottom: (height - h) / 2 - 48 }} color="white" bold textCenter px="8">{label}</Text> : null}
    </View>
  );
}

export interface CardFrameOverlayProps { aligned: boolean; progress?: number; widthRatio?: number; aspect?: number; label?: string; activeColor?: string }

/** ID-card frame (CNIC ratio 1.58) with shaded surroundings and a progress line. */
export function CardFrameOverlay({ aligned, progress = 0, widthRatio = 0.85, aspect = 1.58, label, activeColor }: CardFrameOverlayProps) {
  const t = usePropyTheme();
  const { width } = useWindowDimensions();
  const w = width * widthRatio, h = w / aspect, c = aligned ? activeColor ?? t.primary : 'rgba(255,255,255,0.85)';
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <View style={{ flex: 1, backgroundColor: SHADE }} />
      <View style={{ flexDirection: 'row', height: h }}>
        <View style={{ flex: 1, backgroundColor: SHADE }} />
        <View style={{ width: w, height: h, borderRadius: 16, borderWidth: 3, borderColor: c }}>
          <Box absolute style={{ left: 0, right: 0, bottom: -16 }} h="4px" rounded="full" bg="rgba(255,255,255,0.3)" overflow="hidden">
            <Box h="4px" bg={c} style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }} />
          </Box>
        </View>
        <View style={{ flex: 1, backgroundColor: SHADE }} />
      </View>
      <View style={{ flex: 1, backgroundColor: SHADE, alignItems: 'center', paddingTop: 32 }}>
        {label ? <Text color="white" bold textCenter px="8">{label}</Text> : null}
      </View>
    </View>
  );
}

export interface FaceBoxProps { bounds: { x: number; y: number; width: number; height: number } | null; detected: boolean; color?: string }

/** Corner-bracket box drawn at detector bounds (screen coordinates). */
export function FaceBoundingBox({ bounds, detected, color }: FaceBoxProps) {
  const t = usePropyTheme();
  if (!bounds) return null;
  const c = color ?? (detected ? t.success : t.warning), L = Math.min(bounds.width, bounds.height) * 0.22, B = 3;
  const corner = (s: any) => <View style={[{ position: 'absolute', width: L, height: L, borderColor: c }, s]} />;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: bounds.x, top: bounds.y, width: bounds.width, height: bounds.height }}>
      {corner({ top: 0, left: 0, borderTopWidth: B, borderLeftWidth: B, borderTopLeftRadius: 8 })}
      {corner({ top: 0, right: 0, borderTopWidth: B, borderRightWidth: B, borderTopRightRadius: 8 })}
      {corner({ bottom: 0, left: 0, borderBottomWidth: B, borderLeftWidth: B, borderBottomLeftRadius: 8 })}
      {corner({ bottom: 0, right: 0, borderBottomWidth: B, borderRightWidth: B, borderBottomRightRadius: 8 })}
    </View>
  );
}
