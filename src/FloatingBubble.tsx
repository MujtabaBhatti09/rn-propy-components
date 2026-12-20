import React, { useRef, useState } from 'react';
import { Animated, Dimensions, PanResponder } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface BubbleAction { key: string; label: string; icon?: React.ReactNode; onPress: () => void }

export interface FloatingBubbleProps {
  actions: BubbleAction[];
  icon?: React.ReactNode;
  size?: number;
  initial?: { x: number; y: number };
  /** snap to nearest side after drag (default true) */
  snapToEdge?: boolean;
  onPositionChange?: (p: { x: number; y: number }) => void;
}

/** iOS AssistiveTouch-style draggable bubble that opens an action menu. Persist position via onPositionChange. */
export function FloatingBubble({ actions, icon, size = 56, initial, snapToEdge = true, onPositionChange }: FloatingBubbleProps) {
  const t = usePropyTheme();
  const { width, height } = Dimensions.get('window');
  const start = initial ?? { x: width - size - 12, y: height * 0.6 };
  const pos = useRef(new Animated.ValueXY(start)).current;
  const last = useRef(start);
  const [open, setOpen] = useState(false);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) + Math.abs(g.dy) > 6,
    onPanResponderMove: (_, g) => pos.setValue({ x: last.current.x + g.dx, y: last.current.y + g.dy }),
    onPanResponderRelease: (_, g) => {
      let x = last.current.x + g.dx; const y = Math.max(40, Math.min(height - size - 40, last.current.y + g.dy));
      x = snapToEdge ? (x + size / 2 < width / 2 ? 12 : width - size - 12) : Math.max(0, Math.min(width - size, x));
      last.current = { x, y };
      Animated.spring(pos, { toValue: { x, y }, useNativeDriver: false }).start();
      onPositionChange?.({ x, y });
    },
  })).current;
  const leftSide = last.current.x < width / 2;
  return (
    <Animated.View {...pan.panHandlers} style={{ position: 'absolute', left: pos.x, top: pos.y, zIndex: 999 }}>
      {open ? (
        <Col absolute style={{ bottom: size + 8, [leftSide ? 'left' : 'right']: 0 }} bg="rgba(20,20,20,0.92)" rounded="2xl" p={2} gap={1} minW="180px">
          {actions.map((a) => (
            <TouchableBox key={a.key} onPress={() => { setOpen(false); a.onPress(); }} px={3} py={2.5} rounded="lg">
              <Row itemsCenter gap={2.5}>{a.icon}<Text color="white" fontSize={13}>{a.label}</Text></Row>
            </TouchableBox>
          ))}
        </Col>
      ) : null}
      <TouchableBox activeOpacity={0.85} onPress={() => setOpen((o) => !o)} w={`${size}px`} h={`${size}px`} rounded="full" itemsCenter justifyCenter
        bg={open ? t.text : t.primary} shadow="lg" opacity={0.95}>
        {icon ?? <Box w="22px" h="22px" rounded="full" border={3} borderColor="white" />}
      </TouchableBox>
    </Animated.View>
  );
}
