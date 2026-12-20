import React, { useState } from 'react';
import { Modal } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { Calendar, CalendarProps } from './Calendar';
import { Label } from './Label';
import { Button } from './Button';
import { usePropyTheme } from './theme';

type Shared = Pick<CalendarProps, 'minDate' | 'maxDate' | 'firstDayOfWeek' | 'months' | 'weekdays'> & {
  label?: string; required?: boolean; placeholder?: string; error?: string; disabled?: boolean;
  /** how the value is shown in the field */
  format?: (iso: string) => string;
  icon?: React.ReactNode;
};

function Field({ text, placeholder, error, disabled, icon, onPress }: { text?: string; placeholder: string; error?: string; disabled?: boolean; icon?: React.ReactNode; onPress: () => void }) {
  const t = usePropyTheme();
  return (
    <TouchableBox disabled={disabled} onPress={onPress} flexRow itemsCenter justifyBetween px="4" py="4" rounded={`${t.radius}px` as any}
      bg={error ? t.errorBg : t.inputBg} border={1} borderColor={error ? t.danger : t.inputBg} opacity={disabled ? 0.5 : 1}>
      <Text fontSize={13} color={text ? t.text : t.placeholder}>{text || placeholder}</Text>
      {icon ?? <Text color={t.muted}>📅</Text>}
    </TouchableBox>
  );
}

function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const t = usePropyTheme();
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableBox activeOpacity={1} flex1 bg="rgba(0,0,0,0.4)" justifyCenter px="5" onPress={onClose}>
        <TouchableBox activeOpacity={1} bg={t.surface} rounded="2xl" p="4">{children}</TouchableBox>
      </TouchableBox>
    </Modal>
  );
}

export interface DatePickerProps extends Shared { value: string | null; onChange: (iso: string) => void }

/** Field + modal calendar. Values are ISO 'YYYY-MM-DD'. */
export function DatePicker({ value, onChange, label, required, placeholder = 'Select date', error, disabled, format = (s) => s, icon, ...cal }: DatePickerProps) {
  const t = usePropyTheme();
  const [open, setOpen] = useState(false);
  return (
    <Col gap="1.5">
      {label ? <Label label={label} required={required} /> : null}
      <Field text={value ? format(value) : ''} placeholder={placeholder} error={error} disabled={disabled} icon={icon} onPress={() => setOpen(true)} />
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
      <Sheet open={open} onClose={() => setOpen(false)}>
        <Calendar {...cal} selected={value} onDayPress={(d) => { onChange(d); setOpen(false); }} />
      </Sheet>
    </Col>
  );
}

export interface DateRange { start: string | null; end: string | null }
export interface DateRangePickerProps extends Shared {
  value: DateRange;
  onChange: (r: DateRange) => void;
  applyLabel?: string;
  clearLabel?: string;
  /** max days in the range */
  maxDays?: number;
}

export function DateRangePicker({ value, onChange, label, required, placeholder = 'Select range', error, disabled, format = (s) => s, icon,
  applyLabel = 'Apply', clearLabel = 'Clear', maxDays, ...cal }: DateRangePickerProps) {
  const t = usePropyTheme();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange>(value);
  const press = (d: string) => {
    if (!draft.start || draft.end || d < draft.start) return setDraft({ start: d, end: null });
    if (maxDays) {
      const days = (Date.parse(d) - Date.parse(draft.start)) / 864e5 + 1;
      if (days > maxDays) return setDraft({ start: d, end: null });
    }
    setDraft({ start: draft.start, end: d });
  };
  const text = value.start ? `${format(value.start)}${value.end ? ` – ${format(value.end)}` : ''}` : '';
  return (
    <Col gap="1.5">
      {label ? <Label label={label} required={required} /> : null}
      <Field text={text} placeholder={placeholder} error={error} disabled={disabled} icon={icon} onPress={() => { setDraft(value); setOpen(true); }} />
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
      <Sheet open={open} onClose={() => setOpen(false)}>
        <Calendar {...cal} selected={[draft.start, draft.end]} onDayPress={press} />
        <Row gap="3" mt="4">
          <Box flex1><Button title={clearLabel} variant="outline" onPress={() => setDraft({ start: null, end: null })} /></Box>
          <Box flex1><Button title={applyLabel} disabled={!draft.start} onPress={() => { onChange(draft.end ? draft : { start: draft.start, end: draft.start }); setOpen(false); }} /></Box>
        </Row>
      </Sheet>
    </Col>
  );
}
