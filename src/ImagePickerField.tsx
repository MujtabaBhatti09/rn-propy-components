import React, { useState } from 'react';
import { Image, Modal } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { Label } from './Label';
import { usePropyTheme } from './theme';

export interface PickedFile { uri: string; name?: string; type?: string; size?: number }

export interface ImagePickerFieldProps {
  value: PickedFile[];
  onChange: (files: PickedFile[]) => void;
  /** plug in any picker (react-native-image-picker, document-picker, camera…) and return the files */
  onPick: (remaining: number) => Promise<PickedFile[] | null | undefined>;
  max?: number;
  /** bytes */
  maxSize?: number;
  onReject?: (reason: 'max' | 'size', file?: PickedFile) => void;
  label?: string;
  required?: boolean;
  error?: string;
  columns?: number;
  addLabel?: string;
}

/** Thumbnail grid with add tile, remove buttons and a full-screen preview. Picker-agnostic. */
export function ImagePickerField({ value, onChange, onPick, max = 5, maxSize, onReject, label, required, error, columns = 3, addLabel = 'Add' }: ImagePickerFieldProps) {
  const t = usePropyTheme();
  const [preview, setPreview] = useState<PickedFile | null>(null);
  const remaining = max - value.length;
  const add = async () => {
    if (remaining <= 0) return onReject?.('max');
    const picked = (await onPick(remaining)) ?? [];
    const ok = picked.filter((f) => { if (maxSize && f.size && f.size > maxSize) { onReject?.('size', f); return false; } return true; });
    onChange([...value, ...ok].slice(0, max));
  };
  const w = `${(100 / columns).toFixed(4)}%`;
  return (
    <Col gap={2}>
      {label ? <Label label={label} required={required} hint={`${value.length}/${max}`} /> : null}
      <Row flexWrap style={{ marginHorizontal: -4 }}>
        {value.map((f, i) => (
          <Box key={f.uri + i} w={w as any} p={1}>
            <TouchableBox onPress={() => setPreview(f)} rounded="lg" overflow="hidden" bg={t.inputBg} style={{ aspectRatio: 1 }}>
              <Image source={{ uri: f.uri }} style={{ width: '100%', height: '100%' }} />
              <TouchableBox absolute style={{ top: 4, right: 4 }} w="22px" h="22px" rounded="full" bg="rgba(0,0,0,0.6)" itemsCenter justifyCenter
                onPress={() => onChange(value.filter((_, j) => j !== i))}>
                <Text color="white" fontSize={12} bold>×</Text>
              </TouchableBox>
            </TouchableBox>
          </Box>
        ))}
        {remaining > 0 && (
          <Box w={w as any} p={1}>
            <TouchableBox onPress={add} rounded="lg" border={1.5} borderColor={t.primary} itemsCenter justifyCenter bg={t.primaryLight} style={{ aspectRatio: 1, borderStyle: 'dashed' }}>
              <Text fontSize={22} color={t.primary}>＋</Text>
              <Text fontSize={11} color={t.primary}>{addLabel} ({remaining})</Text>
            </TouchableBox>
          </Box>
        )}
      </Row>
      {error ? <Text fontSize={11} color={t.danger}>{error}</Text> : null}
      <Modal visible={!!preview} transparent animationType="fade" onRequestClose={() => setPreview(null)}>
        <TouchableBox activeOpacity={1} flex1 bg="rgba(0,0,0,0.92)" itemsCenter justifyCenter onPress={() => setPreview(null)}>
          {preview ? <Image source={{ uri: preview.uri }} resizeMode="contain" style={{ width: '100%', height: '80%' }} /> : null}
        </TouchableBox>
      </Modal>
    </Col>
  );
}
