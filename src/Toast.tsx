import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, PanResponder } from 'react-native';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { useInsets } from './insets';
import { usePropyTheme } from './theme';

export type ToastType = 'success' | 'error' | 'info' | 'warning';
export interface ToastOptions { title?: string; message: string; type?: ToastType; duration?: number; action?: { label: string; onPress: () => void } }
interface Item extends ToastOptions { id: number }

interface ToastApi {
  show: (o: ToastOptions | string) => number;
  success: (m: string, title?: string) => number;
  error: (m: string, title?: string) => number;
  info: (m: string, title?: string) => number;
  warning: (m: string, title?: string) => number;
  hide: (id: number) => void;
  clear: () => void;
}

const Ctx = createContext<ToastApi | null>(null);
let globalApi: ToastApi | null = null;

/** Call anywhere (outside components too) once <ToastProvider> is mounted. */
export const toast: ToastApi = {
  show: (o) => globalApi?.show(o) ?? -1,
  success: (m, t) => globalApi?.success(m, t) ?? -1,
  error: (m, t) => globalApi?.error(m, t) ?? -1,
  info: (m, t) => globalApi?.info(m, t) ?? -1,
  warning: (m, t) => globalApi?.warning(m, t) ?? -1,
  hide: (id) => globalApi?.hide(id),
  clear: () => globalApi?.clear(),
};
export const useToast = () => { const c = useContext(Ctx); if (!c) throw new Error('useToast needs <ToastProvider>'); return c; };

export interface ToastProviderProps { children: React.ReactNode; position?: 'top' | 'bottom'; max?: number; defaultDuration?: number }

export function ToastProvider({ children, position = 'top', max = 3, defaultDuration = 3000 }: ToastProviderProps) {
  const [items, setItems] = useState<Item[]>([]);
  const id = useRef(0);
  const hide = useCallback((i: number) => setItems((l) => l.filter((x) => x.id !== i)), []);
  const api = useMemo<ToastApi>(() => {
    const show = (o: ToastOptions | string) => {
      const opt = typeof o === 'string' ? { message: o } : o;
      const n = ++id.current;
      setItems((l) => [...l, { type: 'info' as ToastType, duration: defaultDuration, ...opt, id: n }].slice(-max));
      return n;
    };
    const mk = (type: ToastType) => (message: string, title?: string) => show({ message, title, type });
    return { show, hide, clear: () => setItems([]), success: mk('success'), error: mk('error'), info: mk('info'), warning: mk('warning') };
  }, [defaultDuration, max, hide]);
  useEffect(() => { globalApi = api; return () => { if (globalApi === api) globalApi = null; }; }, [api]);
  const insets = useInsets();
  return (
    <Ctx.Provider value={api}>
      {children}
      <Box absolute pointerEvents="box-none" style={{ left: 12, right: 12, ...(position === 'top' ? { top: insets.top + 8 } : { bottom: insets.bottom + 16 }) }} gap="2">
        {items.map((it) => <ToastCard key={it.id} item={it} position={position} onDone={() => hide(it.id)} />)}
      </Box>
    </Ctx.Provider>
  );
}

function ToastCard({ item, position, onDone }: { item: Item; position: 'top' | 'bottom'; onDone: () => void }) {
  const t = usePropyTheme();
  const dir = position === 'top' ? -1 : 1;
  const y = useRef(new Animated.Value(dir * 80)).current;
  const op = useRef(new Animated.Value(0)).current;
  const out = useCallback(() => {
    Animated.parallel([Animated.timing(y, { toValue: dir * 80, duration: 180, useNativeDriver: true }), Animated.timing(op, { toValue: 0, duration: 180, useNativeDriver: true })]).start(onDone);
  }, [dir, onDone, op, y]);
  useEffect(() => {
    Animated.parallel([Animated.spring(y, { toValue: 0, useNativeDriver: true, damping: 15 }), Animated.timing(op, { toValue: 1, duration: 180, useNativeDriver: true })]).start();
    const timer = item.duration && item.duration > 0 ? setTimeout(out, item.duration) : undefined;
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 6,
    onPanResponderMove: (_, g) => { if (g.dy * dir > 0) y.setValue(g.dy); },
    onPanResponderRelease: (_, g) => (g.dy * dir > 30 ? out() : Animated.spring(y, { toValue: 0, useNativeDriver: true }).start()),
  })).current;
  const color = { success: t.success, error: t.danger, info: t.primary, warning: t.warning }[item.type ?? 'info'];
  return (
    <Animated.View {...pan.panHandlers} style={{ transform: [{ translateY: y }], opacity: op }}>
      <Row bg={t.surface} rounded="xl" shadow="lg" overflow="hidden" itemsCenter>
        <Box w="5px" selfStretch bg={color} />
        <Col flex1 px="3.5" py="3" gap="0.5">
          {item.title ? <Text bold fontSize={14} color={t.text}>{item.title}</Text> : null}
          <Text fontSize={13} color={t.muted}>{item.message}</Text>
        </Col>
        {item.action ? <TouchableBox px="3" onPress={() => { item.action!.onPress(); out(); }}><Text bold color={color}>{item.action.label}</Text></TouchableBox> : null}
      </Row>
    </Animated.View>
  );
}
