import React from 'react';
import { FlatList } from 'react-native';
import { Box, Col } from 'rn-propy-wind';
import { Title } from './Title';

export interface HorizontalSectionProps<T> {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor?: (item: T, index: number) => string;
  gap?: number;
  /** horizontal padding of the list */
  inset?: number;
}

/** "Title  ·  See all" + horizontal scrolling row — home-screen rails. */
export function HorizontalSection<T>({ title, actionLabel, onActionPress, data, renderItem, keyExtractor, gap = 12, inset = 16 }: HorizontalSectionProps<T>) {
  return (
    <Col gap={3}>
      <Box px={`${inset}px` as any}><Title title={title} actionLabel={actionLabel} onActionPress={onActionPress} /></Box>
      <FlatList horizontal data={data} showsHorizontalScrollIndicator={false} keyExtractor={keyExtractor ?? ((_, i) => String(i))}
        contentContainerStyle={{ paddingHorizontal: inset, gap }} renderItem={({ item, index }) => <>{renderItem(item, index)}</>} />
    </Col>
  );
}
