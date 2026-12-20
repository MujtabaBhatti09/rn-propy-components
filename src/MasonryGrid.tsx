import React, { useEffect, useMemo, useState } from 'react';
import { Image, LayoutChangeEvent } from 'react-native';
import { Box, Row, TouchableBox } from 'rn-propy-wind';

export interface MasonryGridProps {
  images: string[];
  columns?: number;
  gap?: number;
  radius?: number;
  onImagePress?: (uri: string, index: number) => void;
  /** used until real size is known */
  fallbackRatio?: number;
}

/** Pinterest-style grid: images keep their aspect ratio, placed into the shortest column. */
export function MasonryGrid({ images, columns = 2, gap = 8, radius = 12, onImagePress, fallbackRatio = 1 }: MasonryGridProps) {
  const [w, setW] = useState(0);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  useEffect(() => {
    images.forEach((u) => { if (ratios[u] == null) Image.getSize(u, (iw, ih) => setRatios((r) => ({ ...r, [u]: ih / iw })), () => setRatios((r) => ({ ...r, [u]: fallbackRatio }))); });
  }, [images]); // eslint-disable-line react-hooks/exhaustive-deps
  const colW = (w - gap * (columns - 1)) / columns;
  const cols = useMemo(() => {
    const out: { uri: string; i: number; h: number }[][] = Array.from({ length: columns }, () => []);
    const hs = Array(columns).fill(0);
    images.forEach((uri, i) => {
      const h = colW * (ratios[uri] ?? fallbackRatio);
      const c = hs.indexOf(Math.min(...hs));
      out[c].push({ uri, i, h }); hs[c] += h + gap;
    });
    return out;
  }, [images, ratios, colW, columns, gap, fallbackRatio]);
  return (
    <Row onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)} style={{ gap }} itemsStart>
      {w > 0 && cols.map((col, ci) => (
        <Box key={ci} flex1 style={{ gap }}>
          {col.map(({ uri, i, h }) => (
            <TouchableBox key={uri + i} activeOpacity={0.85} disabled={!onImagePress} onPress={() => onImagePress?.(uri, i)}>
              <Image source={{ uri }} style={{ width: '100%', height: h, borderRadius: radius, backgroundColor: '#eee' }} />
            </TouchableBox>
          ))}
        </Box>
      ))}
    </Row>
  );
}
