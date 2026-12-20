import React from 'react';
import { Image, ImageSourcePropType } from 'react-native';
import { Box, Col, Row, Text, type ColorValue } from 'rn-propy-wind';
import { Card, CardProps } from './Card';
import { usePropyTheme } from './theme';

const img = (s?: ImageSourcePropType | string) => (typeof s === 'string' ? { uri: s } : s);

/* ── MediaCard: animal / zoo / event / food-court / place cards ── */
export interface MediaCardProps extends Omit<CardProps, 'children'> {
  image?: ImageSourcePropType | string;
  imageHeight?: number;
  title: string;
  subtitle?: string;
  /** small chips/badges over the image (top-left) */
  overlay?: React.ReactNode;
  /** row under the title (location, time, price…) */
  meta?: React.ReactNode;
  footer?: React.ReactNode;
  /** 'vertical' (image on top) | 'horizontal' (thumbnail left) | 'cover' (text over image) */
  layout?: 'vertical' | 'horizontal' | 'cover';
  width?: number | string;
}

export function MediaCard({ image, imageHeight = 140, title, subtitle, overlay, meta, footer, layout = 'vertical', width, ...card }: MediaCardProps) {
  const t = usePropyTheme();
  const w = typeof width === 'number' ? `${width}px` : width;
  if (layout === 'cover') {
    return (
      <Card p="0" w={w as any} h={`${imageHeight * 1.4}px`} {...card}>
        {image ? <Image source={img(image)!} style={{ position: 'absolute', width: '100%', height: '100%' }} /> : null}
        <Box absolute style={{ left: 0, right: 0, bottom: 0 }} p="3" bg="rgba(0,0,0,0.45)">
          <Text bold color="white" fontSize={15} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text color="rgba(255,255,255,0.85)" fontSize={12} numberOfLines={1}>{subtitle}</Text> : null}
          {meta}
        </Box>
        {overlay ? <Box absolute style={{ top: 8, left: 8 }}>{overlay}</Box> : null}
      </Card>
    );
  }
  const horizontal = layout === 'horizontal';
  return (
    <Card p="0" w={w as any} {...card}>
      <Box flexRow={horizontal}>
        {image ? (
          <Box relative>
            <Image source={img(image)!} style={horizontal ? { width: 96, height: 96 } : { width: '100%', height: imageHeight }} />
            {overlay ? <Box absolute style={{ top: 8, left: 8 }}>{overlay}</Box> : null}
          </Box>
        ) : null}
        <Col flex1={horizontal} p="3" gap="1">
          <Text bold fontSize={15} color={t.text} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text fontSize={12} color={t.muted} numberOfLines={2}>{subtitle}</Text> : null}
          {meta}
          {footer}
        </Col>
      </Box>
    </Card>
  );
}

/* ── MetaItem: icon + text inside cards ── */
export function MetaItem({ icon, text, color }: { icon?: React.ReactNode; text: string; color?: string }) {
  const t = usePropyTheme();
  return <Row itemsCenter gap="1">{icon}<Text fontSize={12} color={color ?? t.muted} numberOfLines={1} flexShrink>{text}</Text></Row>;
}

/* ── KeyValueRow (bar): "Entry fee ........ Rs 500" ── */
export function KeyValueRow({ label, value, bold, dotted }: { label: string; value?: React.ReactNode; bold?: boolean; dotted?: boolean }) {
  const t = usePropyTheme();
  return (
    <Row itemsCenter gap="2" py="1.5">
      <Text fontSize={13} color={t.muted} bold={bold}>{label}</Text>
      {dotted ? <Box flex1 h="1px" style={{ borderBottomWidth: 1, borderStyle: 'dashed', borderColor: t.border }} /> : <Box flex1 />}
      {typeof value === 'string' || typeof value === 'number' ? <Text fontSize={13} color={t.text} bold={bold}>{value}</Text> : value}
    </Row>
  );
}

/* ── TicketCard ── */
export interface TicketCardProps extends Omit<CardProps, 'children'> {
  title: string;
  code?: string;
  rows: { label: string; value: React.ReactNode }[];
  total?: { label: string; value: React.ReactNode };
  /** QR / barcode element */
  qr?: React.ReactNode;
  notchColor?: ColorValue;
}

/** Ticket with perforated divider, detail rows, total and optional QR. */
export function TicketCard({ title, code, rows, total, qr, notchColor, ...card }: TicketCardProps) {
  const t = usePropyTheme();
  const notch = notchColor ?? t.inputBg;
  return (
    <Card p="0" {...card}>
      <Row p="4" itemsCenter justifyBetween bg={t.primaryLight}>
        <Text bold fontSize={16} color={t.text}>{title}</Text>
        {code ? <Text fontSize={12} color={t.primary} bold>#{code}</Text> : null}
      </Row>
      <Box px="4" py="2">{rows.map((r, i) => <KeyValueRow key={i} label={r.label} value={r.value} dotted />)}</Box>
      {(total || qr) ? (
        <>
          <Row itemsCenter>
            <Box w="20px" h="20px" rounded="full" bg={notch} style={{ marginLeft: -10 }} />
            <Box flex1 h="1px" style={{ borderBottomWidth: 1.5, borderStyle: 'dashed', borderColor: t.border }} />
            <Box w="20px" h="20px" rounded="full" bg={notch} style={{ marginRight: -10 }} />
          </Row>
          <Box px="4" py="3" itemsCenter gap="3">
            {total ? <Box w="100%"><KeyValueRow label={total.label} value={total.value} bold /></Box> : null}
            {qr}
          </Box>
        </>
      ) : null}
    </Card>
  );
}

/* ── NotificationCard ── */
export interface NotificationCardProps extends Omit<CardProps, 'children'> { title: string; body?: string; time?: string; read?: boolean; icon?: React.ReactNode }

export function NotificationCard({ title, body, time, read, icon, ...card }: NotificationCardProps) {
  const t = usePropyTheme();
  return (
    <Card variant={read ? 'outline' : 'flat'} bg={read ? t.surface : t.primaryLight} py="3.5" px="4" {...card}>
      <Row gap="3">
        {icon}
        <Col flex1 gap="1">
          <Row justifyBetween itemsCenter gap="2">
            <Text flex1 bold={!read} semibold={read} fontSize={14} color={t.text} numberOfLines={1}>{title}</Text>
            {!read ? <Box w="8px" h="8px" rounded="full" bg={t.primary} /> : null}
          </Row>
          {body ? <Text fontSize={13} color={t.muted} numberOfLines={3}>{body}</Text> : null}
          {time ? <Text fontSize={11} color={t.placeholder}>{time}</Text> : null}
        </Col>
      </Row>
    </Card>
  );
}

/* ── StatCard (attendance summary etc.) ── */
export interface StatCardProps extends Omit<CardProps, 'children'> { title: string; value: string | number; description?: string; icon?: React.ReactNode; tint?: string; valueColor?: string }

export function StatCard({ title, value, description, icon, tint, valueColor, ...card }: StatCardProps) {
  const t = usePropyTheme();
  return (
    <Card variant="flat" bg={tint ?? t.primaryLight} gap="2" {...card}>
      <Row itemsCenter justifyBetween><Text fontSize={12} semibold color={t.text}>{title}</Text>{icon}</Row>
      <Text fontSize={28} bold color={valueColor ?? t.primary}>{value}</Text>
      {description ? <Text fontSize={11} color={t.muted}>{description}</Text> : null}
    </Card>
  );
}

/* ── PersonCard (employee list / attendance rows) ── */
export interface PersonCardProps extends Omit<CardProps, 'children' | 'right'> {
  name: string;
  subtitle?: string;
  avatar?: ImageSourcePropType | string;
  right?: React.ReactNode;
  /** extra content under the header (attendance times, stats) */
  children?: React.ReactNode;
}

export function PersonCard({ name, subtitle, avatar, right, children, ...card }: PersonCardProps) {
  const t = usePropyTheme();
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <Card gap="3" {...card}>
      <Row itemsCenter gap="3">
        {avatar ? <Image source={img(avatar)!} style={{ width: 44, height: 44, borderRadius: 22 }} />
          : <Box w="44px" h="44px" rounded="full" bg={t.primaryLight} itemsCenter justifyCenter><Text bold color={t.primary}>{initials}</Text></Box>}
        <Col flex1>
          <Text bold fontSize={14} color={t.text} numberOfLines={1}>{name}</Text>
          {subtitle ? <Text fontSize={12} color={t.muted} numberOfLines={1}>{subtitle}</Text> : null}
        </Col>
        {right}
      </Row>
      {children}
    </Card>
  );
}

/* ── TimelineCard (trip / schedule event) ── */
export interface TimelineCardProps extends Omit<CardProps, 'children' | 'right'> { time: string; endTime?: string; title: string; subtitle?: string; active?: boolean; last?: boolean; right?: React.ReactNode }

export function TimelineCard({ time, endTime, title, subtitle, active, last, right, onPress, ...card }: TimelineCardProps) {
  const t = usePropyTheme();
  return (
    <Row gap="3">
      <Col w="56px" itemsEnd pt="3"><Text fontSize={12} bold color={active ? t.primary : t.text}>{time}</Text>{endTime ? <Text fontSize={11} color={t.muted}>{endTime}</Text> : null}</Col>
      <Col itemsCenter>
        <Box w="12px" h="12px" rounded="full" mt="3.5" bg={active ? t.primary : t.surface} border={2} borderColor={t.primary} />
        {!last ? <Box flex1 w="2px" bg={t.border} /> : null}
      </Col>
      <Box flex1 pb="3">
        <Card onPress={onPress} variant={active ? 'flat' : 'outline'} bg={active ? t.primaryLight : t.surface} p="3" {...card}>
          <Row itemsCenter gap="2"><Col flex1><Text bold fontSize={14} color={t.text}>{title}</Text>{subtitle ? <Text fontSize={12} color={t.muted}>{subtitle}</Text> : null}</Col>{right}</Row>
        </Card>
      </Box>
    </Row>
  );
}

/* ── WeatherCard ── */
export interface WeatherCardProps extends Omit<CardProps, 'children'> {
  temperature: string | number;
  unit?: string;
  condition: string;
  day?: string;
  icon?: React.ReactNode;
  stats?: { label: string; value: string }[];
}

export function WeatherCard({ temperature, unit = '°C', condition, day, icon, stats = [], ...card }: WeatherCardProps) {
  const t = usePropyTheme();
  return (
    <Card gap="3" {...card}>
      <Row itemsCenter justifyBetween>
        <Col>
          {day ? <Text fontSize={12} color={t.muted}>{day}</Text> : null}
          <Text fontSize={36} bold color={t.text}>{temperature}{unit}</Text>
          <Text fontSize={13} color={t.muted}>{condition}</Text>
        </Col>
        {icon}
      </Row>
      {stats.length ? <Row justifyBetween>{stats.map((s) => <Col key={s.label} itemsCenter><Text fontSize={13} bold color={t.text}>{s.value}</Text><Text fontSize={11} color={t.muted}>{s.label}</Text></Col>)}</Row> : null}
    </Card>
  );
}
