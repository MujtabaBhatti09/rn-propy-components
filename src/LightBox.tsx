import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, Modal, StatusBar } from 'react-native';
import { Box, Row, Text, TouchableBox, type ColorValue } from 'rn-propy-wind';
import { useInsets } from './insets';

export interface LightBoxProps {
  images: (string | { uri: string; caption?: string })[];
  visible: boolean;
  onClose: () => void;
  initialIndex?: number;
  backgroundColor?: ColorValue;
}

/** Full-screen swipeable image viewer with counter and dots. */
export function LightBox({ images, visible, onClose, initialIndex = 0, backgroundColor = 'rgba(0,0,0,0.95)' }: LightBoxProps) {
  const { width, height } = Dimensions.get('window');
  const insets = useInsets();
  const [index, setIndex] = useState(initialIndex);
  const list = useRef<FlatList>(null);
  useEffect(() => { if (visible) { setIndex(initialIndex); setTimeout(() => list.current?.scrollToIndex({ index: initialIndex, animated: false }), 0); } }, [visible, initialIndex]);
  const items = images.map((i) => (typeof i === 'string' ? { uri: i } : i)) as { uri: string; caption?: string }[];
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <StatusBar barStyle="light-content" />
      <Box flex1 bg={backgroundColor}>
        <FlatList ref={list} data={items} horizontal pagingEnabled showsHorizontalScrollIndicator={false} keyExtractor={(_, i) => String(i)}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
          onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
          renderItem={({ item }) => (
            <TouchableBox activeOpacity={1} onPress={onClose} style={{ width, height }} itemsCenter justifyCenter>
              <Image source={{ uri: item.uri }} resizeMode="contain" style={{ width, height: height * 0.8 }} />
              {item.caption ? <Text absolute style={{ bottom: insets.bottom + 48 }} color="white" textCenter px="6">{item.caption}</Text> : null}
            </TouchableBox>
          )} />
        <Row absolute style={{ top: insets.top + 12, left: 16, right: 16 }} justifyBetween itemsCenter>
          <Text color="white" bold>{index + 1} / {items.length}</Text>
          <TouchableBox onPress={onClose} w="36px" h="36px" rounded="full" bg="rgba(255,255,255,0.2)" itemsCenter justifyCenter><Text color="white" fontSize={18}>×</Text></TouchableBox>
        </Row>
        {items.length > 1 ? (
          <Row absolute style={{ bottom: insets.bottom + 20, left: 0, right: 0 }} justifyCenter gap="1.5">
            {items.map((_, i) => <Box key={i} w={i === index ? '18px' : '6px'} h="6px" rounded="full" bg={i === index ? 'white' : 'rgba(255,255,255,0.4)'} />)}
          </Row>
        ) : null}
      </Box>
    </Modal>
  );
}
