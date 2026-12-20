import React from 'react';
import { Image } from 'react-native';
import { Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface FileUploadCardProps {
  title: string;
  /** small text on the right of the title (e.g. "Front") */
  suffix?: string;
  note?: string;
  /** picked file; images are previewed */
  file?: { uri: string; name?: string; type?: string } | null;
  placeholder?: string;
  height?: number;
  onPress?: () => void;
}

export function FileUploadCard({ title, suffix, note, file, placeholder = 'Upload\nDocument', height = 160, onPress }: FileUploadCardProps) {
  const t = usePropyTheme();
  const isImage = file && (!file.type || file.type.startsWith('image'));
  return (
    <Col w="100%" gap={2}>
      <Row itemsCenter justifyBetween>
        <Text semibold fontSize={14} color={t.text}>{title}</Text>
        {suffix ? <Text fontSize={13} color={t.text}>{suffix}</Text> : null}
      </Row>
      <TouchableBox onPress={onPress} w="100%" h={`${height}px`} rounded="xl" bg={t.inputBg} itemsCenter justifyCenter overflow="hidden"
        border={1} borderColor={t.border}>
        {file ? (isImage ? <Image source={{ uri: file.uri }} resizeMode="contain" style={{ width: '100%', height: '100%' }} />
          : <Text px={4} textCenter color={t.text}>📄 {file.name ?? file.uri.split('/').pop()}</Text>)
          : <Text textCenter fontSize={14} color={t.muted}>{placeholder}</Text>}
      </TouchableBox>
      {note ? <Text italic fontSize={13} color={t.muted}>{note}</Text> : null}
    </Col>
  );
}
