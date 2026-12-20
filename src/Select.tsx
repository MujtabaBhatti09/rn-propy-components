import React, { useMemo, useState } from 'react';
import { FlatList, Modal, TextInput } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { Label } from './Label';
import { usePropyTheme } from './theme';

export interface SelectOption<V = string | number> { label: string; value: V; disabled?: boolean }

export interface SelectProps<V = string | number> {
  options: SelectOption<V>[];
  value: V | null | undefined;
  onChange: (value: V, option: SelectOption<V>) => void;
  label?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  /** show a filter box in the sheet */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  renderItem?: (o: SelectOption<V>, selected: boolean) => React.ReactNode;
}

/** Dependency-free dropdown: tapping opens a bottom sheet list. */
export function Select<V = string | number>({ options, value, onChange, label, required, hint, placeholder = 'Select…', error, disabled,
  searchable, searchPlaceholder = 'Search', emptyText = 'No options', renderItem }: SelectProps<V>) {
  const t = usePropyTheme();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const selected = options.find((o) => o.value === value);
  const data = useMemo(() => (q ? options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) : options), [q, options]);
  return (
    <Col w="100%" gap={1.5}>
      {label ? <Label label={label} required={required} hint={hint} /> : null}
      <TouchableBox disabled={disabled} activeOpacity={0.8} onPress={() => setOpen(true)} flexRow itemsCenter justifyBetween
        px={3} py={4} rounded={`${t.radius}px` as any} bg={error ? t.errorBg : t.inputBg} border={1} borderColor={error ? t.danger : t.inputBg}
        opacity={disabled ? 0.5 : 1}>
        <Text fontSize={13} color={selected ? t.text : t.placeholder} numberOfLines={1} flexShrink>{selected?.label ?? placeholder}</Text>
        <Text color={t.muted} fontSize={10}>{open ? '▲' : '▼'}</Text>
      </TouchableBox>
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <TouchableBox activeOpacity={1} flex1 bg="rgba(0,0,0,0.35)" onPress={() => setOpen(false)} />
        <Box bg={t.surface} roundedT="2xl" maxH="70%" pb={8} pt={3}>
          <Box selfCenter w="40px" h="4px" rounded="full" bg={t.border} mb={3} />
          {searchable ? (
            <TextInput value={q} onChangeText={setQ} placeholder={searchPlaceholder} placeholderTextColor={t.placeholder}
              style={{ marginHorizontal: 16, marginBottom: 8, padding: 12, borderRadius: t.radius, backgroundColor: t.inputBg, color: t.text }} />
          ) : null}
          <FlatList data={data} keyExtractor={(o, i) => String(o.value) + i} keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text textCenter color={t.muted} p={6}>{emptyText}</Text>}
            renderItem={({ item }) => {
              const sel = item.value === value;
              return (
                <TouchableBox disabled={item.disabled} onPress={() => { onChange(item.value, item); setOpen(false); setQ(''); }}
                  px={4} py={3.5} bg={sel ? t.primaryLight : 'transparent'} opacity={item.disabled ? 0.4 : 1}>
                  {renderItem ? renderItem(item, sel) : (
                    <Row itemsCenter justifyBetween><Text fontSize={14} color={t.text}>{item.label}</Text>{sel ? <Text color={t.primary}>✓</Text> : null}</Row>
                  )}
                </TouchableBox>
              );
            }} />
        </Box>
      </Modal>
    </Col>
  );
}
