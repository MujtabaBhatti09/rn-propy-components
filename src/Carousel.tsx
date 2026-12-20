import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { Box, Row, type ColorValue } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface CarouselProps<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  height?: number;
  /** item width; default = container width (full-page). Smaller → peeking cards */
  itemWidth?: number;
  gap?: number;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  /** wrap back to the first item */
  loop?: boolean;
  pagination?: boolean | 'dots' | 'bars';
  activeDotColor?: ColorValue;
  dotColor?: ColorValue;
  onIndexChange?: (i: number) => void;
}

/** Paging carousel with autoplay and pagination (FlatList, no Reanimated). */
export function Carousel<T>({ data, renderItem, height = 200, itemWidth, gap = 0, autoPlay, autoPlayInterval = 3500, loop = true,
  pagination = 'dots', activeDotColor, dotColor = '#D1D5DB', onIndexChange }: CarouselProps<T>) {
  const t = usePropyTheme();
  const [w, setW] = useState(0);
  const [index, setIndex] = useState(0);
  const ref = useRef<FlatList<T>>(null);
  const dragging = useRef(false);
  const iw = itemWidth ?? w;
  const step = iw + gap;
  const go = useCallback((i: number) => { ref.current?.scrollToOffset({ offset: i * step, animated: true }); setIndex(i); onIndexChange?.(i); }, [step, onIndexChange]);
  useEffect(() => {
    if (!autoPlay || data.length < 2 || !step) return;
    const id = setInterval(() => {
      if (dragging.current) return;
      const next = index + 1;
      if (next >= data.length) { if (loop) go(0); } else go(next);
    }, autoPlayInterval);
    return () => clearInterval(id);
  }, [autoPlay, autoPlayInterval, index, data.length, loop, step, go]);
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    dragging.current = false;
    const i = Math.round(e.nativeEvent.contentOffset.x / (step || 1));
    if (i !== index) { setIndex(i); onIndexChange?.(i); }
  };
  const active = activeDotColor ?? t.primary;
  return (
    <Box onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)} gap="3">
      {w > 0 ? (
        <FlatList ref={ref} data={data} horizontal showsHorizontalScrollIndicator={false} keyExtractor={(_, i) => String(i)}
          snapToInterval={step} decelerationRate="fast" disableIntervalMomentum
          contentContainerStyle={{ paddingHorizontal: itemWidth ? (w - iw) / 2 : 0 }}
          ItemSeparatorComponent={gap ? () => <Box w={`${gap}px`} /> : undefined}
          getItemLayout={(_, i) => ({ length: step, offset: step * i, index: i })}
          onScrollBeginDrag={() => { dragging.current = true; }} onMomentumScrollEnd={onEnd}
          renderItem={({ item, index: i }) => <Box w={`${iw}px`} h={`${height}px`}>{renderItem(item, i)}</Box>} />
      ) : <Box h={`${height}px`} />}
      {pagination && data.length > 1 ? (
        <Row justifyCenter gap="1.5">
          {data.map((_, i) => (
            <Box key={i} h={pagination === 'bars' ? '4px' : '7px'} w={i === index ? (pagination === 'bars' ? '24px' : '18px') : (pagination === 'bars' ? '12px' : '7px')}
              rounded="full" bg={i === index ? active : dotColor} />
          ))}
        </Row>
      ) : null}
    </Box>
  );
}
