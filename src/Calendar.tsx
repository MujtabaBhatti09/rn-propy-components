import React, { useMemo, useState } from 'react';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

const pad = (n: number) => String(n).padStart(2, '0');
/** 'YYYY-MM-DD' from a Date (local time) */
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromISODate = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

export const DEFAULT_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const DEFAULT_WEEKDAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];

export interface CalendarProps {
  /** single date or [start, end] (ISO 'YYYY-MM-DD') */
  selected?: string | [string | null, string | null] | null;
  onDayPress: (iso: string) => void;
  minDate?: string;
  maxDate?: string;
  initialMonth?: string;
  firstDayOfWeek?: 0 | 1;
  months?: string[];
  weekdays?: string[];
}

/** Dependency-free month calendar with single or range highlight. */
export function Calendar({ selected, onDayPress, minDate, maxDate, initialMonth, firstDayOfWeek = 0, months = DEFAULT_MONTHS, weekdays = DEFAULT_WEEKDAYS }: CalendarProps) {
  const t = usePropyTheme();
  const start0 = initialMonth ?? (Array.isArray(selected) ? selected[0] : selected) ?? toISODate(new Date());
  const [cursor, setCursor] = useState(() => { const d = fromISODate(start0!); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [rs, re] = Array.isArray(selected) ? selected : [selected ?? null, null];
  const cells = useMemo(() => {
    const y = cursor.getFullYear(), m = cursor.getMonth();
    const lead = (new Date(y, m, 1).getDay() - firstDayOfWeek + 7) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const out: (string | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= days; d++) out.push(`${y}-${pad(m + 1)}-${pad(d)}`);
    while (out.length % 7) out.push(null);
    return out;
  }, [cursor, firstDayOfWeek]);
  const wd = firstDayOfWeek ? [...weekdays.slice(1), weekdays[0]] : weekdays;
  const shift = (n: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));
  const today = toISODate(new Date());
  return (
    <Col gap="2">
      <Row itemsCenter justifyBetween px="2">
        <TouchableBox p="2" onPress={() => shift(-1)}><Text fontSize={18} color={t.text}>‹</Text></TouchableBox>
        <Text bold fontSize={15} color={t.text}>{months[cursor.getMonth()]} {cursor.getFullYear()}</Text>
        <TouchableBox p="2" onPress={() => shift(1)}><Text fontSize={18} color={t.text}>›</Text></TouchableBox>
      </Row>
      <Row>{wd.map((w) => <Text key={w} flex1 textCenter fontSize={11} color={t.muted}>{w}</Text>)}</Row>
      {Array.from({ length: cells.length / 7 }, (_, r) => (
        <Row key={r}>
          {cells.slice(r * 7, r * 7 + 7).map((iso, i) => {
            if (!iso) return <Box key={i} flex1 h="40px" />;
            const off = (minDate && iso < minDate) || (maxDate && iso > maxDate);
            const edge = iso === rs || iso === re;
            const inRange = rs && re && iso > rs && iso < re;
            return (
              <TouchableBox key={i} flex1 h="40px" itemsCenter justifyCenter disabled={!!off} onPress={() => onDayPress(iso)}
                bg={inRange ? t.primaryLight : 'transparent'}>
                <Box w="36px" h="36px" rounded="full" itemsCenter justifyCenter bg={edge ? t.primary : 'transparent'}
                  border={iso === today && !edge ? 1 : 0} borderColor={t.primary}>
                  <Text fontSize={13} color={edge ? 'white' : off ? t.border : t.text}>{Number(iso.slice(8))}</Text>
                </Box>
              </TouchableBox>
            );
          })}
        </Row>
      ))}
    </Col>
  );
}
