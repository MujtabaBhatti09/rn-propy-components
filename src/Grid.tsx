import React from 'react';
import { FlatList, FlatListProps } from 'react-native';
import { Box } from 'rn-propy-wind';

export interface GridProps<T> extends Omit<FlatListProps<T>, 'renderItem' | 'numColumns'> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  columns?: number;
  gap?: number;
  /** render as a plain View (inside another ScrollView) instead of FlatList */
  static?: boolean;
}

/** Equal-width grid with gaps; last row keeps column widths. */
export function Grid<T>({ data, renderItem, columns = 2, gap = 12, static: isStatic, ...rest }: GridProps<T>) {
  const cell = (item: T, i: number) => <Box key={i} flex1 style={{ maxWidth: `${100 / columns}%` as any }}>{renderItem(item, i)}</Box>;
  if (isStatic) {
    const rows: T[][] = [];
    data.forEach((d, i) => { if (i % columns === 0) rows.push([]); rows[rows.length - 1].push(d); });
    return (
      <Box style={{ gap }}>
        {rows.map((r, ri) => <Box key={ri} flexRow style={{ gap }}>{r.map((d, ci) => cell(d, ri * columns + ci))}{Array.from({ length: columns - r.length }, (_, k) => <Box key={'f' + k} flex1 />)}</Box>)}
      </Box>
    );
  }
  return (
    <FlatList data={data} numColumns={columns} key={columns} keyExtractor={(_, i) => String(i)}
      columnWrapperStyle={columns > 1 ? { gap } : undefined} contentContainerStyle={{ gap }}
      renderItem={({ item, index }) => cell(item, index)} {...rest} />
  );
}
