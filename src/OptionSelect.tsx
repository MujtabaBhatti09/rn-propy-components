import React, { useState } from 'react';
import { Box, Col, Row, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface OptionItem { value: string; title: string; description?: string; icon?: React.ReactNode; disabled?: boolean }

interface Base { options: OptionItem[]; gap?: number; disabled?: boolean }
export type OptionSelectProps =
  | (Base & { type: 'radio'; value?: string | null; defaultValue?: string | null; onChange?: (v: string) => void })
  | (Base & { type: 'checkbox'; value?: string[]; defaultValue?: string[]; onChange?: (v: string[]) => void });

/** Large card-style radio / checkbox list (controlled or uncontrolled). */
export function OptionSelect(props: OptionSelectProps) {
  const t = usePropyTheme();
  const { options, gap = 3, disabled, type } = props;
  const [inner, setInner] = useState<any>(props.defaultValue ?? (type === 'checkbox' ? [] : null));
  const controlled = props.value !== undefined;
  const cur: any = controlled ? props.value : inner;
  const isSel = (v: string) => (type === 'radio' ? cur === v : Array.isArray(cur) && cur.includes(v));
  const press = (v: string) => {
    let next: any = v;
    if (type === 'checkbox') { const a: string[] = Array.isArray(cur) ? cur : []; next = a.includes(v) ? a.filter((x) => x !== v) : [...a, v]; }
    if (!controlled) setInner(next);
    (props.onChange as any)?.(next);
  };
  return (
    <Col gap={gap}>
      {options.map((o) => {
        const sel = isSel(o.value), off = disabled || o.disabled;
        return (
          <TouchableBox key={o.value} disabled={off} activeOpacity={0.8} onPress={() => press(o.value)} p={4} rounded="2xl" border={2}
            bg={sel ? t.primaryLight : t.surface} borderColor={sel ? t.primary : t.border} opacity={off ? 0.5 : 1}>
            <Row gap={3} itemsCenter={!o.description}>
              <Box w="20px" h="20px" border={2} itemsCenter justifyCenter style={{ borderRadius: type === 'radio' ? 10 : 6 }}
                bg={sel ? t.primary : t.surface} borderColor={sel ? t.primary : t.border}>
                {sel ? (type === 'radio' ? <Box w="8px" h="8px" rounded="full" bg="white" /> : <Text color="white" bold fontSize={11}>✓</Text>) : null}
              </Box>
              {o.icon}
              <Col flex1 gap={0.5}>
                <Text bold fontSize={13} color={t.text}>{o.title}</Text>
                {o.description ? <Text fontSize={11} color={t.muted}>{o.description}</Text> : null}
              </Col>
            </Row>
          </TouchableBox>
        );
      })}
    </Col>
  );
}
