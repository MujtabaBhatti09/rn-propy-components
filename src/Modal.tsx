import { resolveColor } from 'rn-propy-wind';
import React from 'react';
import { Modal as RNModal, Pressable, StyleSheet } from 'react-native';
import { Box, BoxProps, Col, Row, Text, type ColorValue } from 'rn-propy-wind';
import { Button, ButtonVariant } from './Button';
import { usePropyTheme } from './theme';

export interface ModalProps extends BoxProps {
  visible: boolean;
  onClose?: () => void;
  /** tap backdrop to close (default true) */
  dismissOnBackdrop?: boolean;
  position?: 'center' | 'bottom';
  animation?: 'fade' | 'slide' | 'none';
  backdropColor?: ColorValue;
  children?: React.ReactNode;
}

/** Backdrop + card. Base for every dialog. */
export function Modal({ visible, onClose, dismissOnBackdrop = true, position = 'center', animation = 'fade', backdropColor = 'rgba(0,0,0,0.45)', children, ...card }: ModalProps) {
  const t = usePropyTheme();
  const bottom = position === 'bottom';
  return (
    <RNModal visible={visible} transparent statusBarTranslucent animationType={animation} onRequestClose={onClose}>
      <Box flex1 justifyCenter={!bottom} justifyEnd={bottom} px={bottom ? 0 : 5}>
        <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: resolveColor(backdropColor) }]} onPress={dismissOnBackdrop ? onClose : undefined} />
        <Box bg={t.surface} rounded={bottom ? undefined : '2xl'} roundedT={bottom ? '3xl' : undefined} p="5" {...card}>{children}</Box>
      </Box>
    </RNModal>
  );
}

export interface DialogAction { label: string; onPress: () => void; variant?: ButtonVariant; loading?: boolean }

export interface DialogProps extends Omit<ModalProps, 'children'> {
  title?: string;
  /** string or list of paragraphs */
  description?: string | string[];
  icon?: React.ReactNode;
  actions?: DialogAction[];
  /** stack buttons vertically */
  vertical?: boolean;
  children?: React.ReactNode;
}

/** Title + text + action buttons. */
export function Dialog({ title, description, icon, actions = [], vertical, children, ...modal }: DialogProps) {
  const t = usePropyTheme();
  const lines = Array.isArray(description) ? description : description ? [description] : [];
  const Btns = vertical ? Col : Row;
  return (
    <Modal {...(modal as ModalProps)}>
      <Col itemsCenter gap="3">
        {icon}
        {title ? <Text bold fontSize={18} textCenter color={t.text}>{title}</Text> : null}
        {lines.map((l, i) => <Text key={i} fontSize={14} textCenter color={t.muted}>{l}</Text>)}
        {children}
      </Col>
      {actions.length ? (
        <Btns gap="3" mt="5">
          {actions.map((a, i) => <Box key={i} flex1={!vertical}><Button title={a.label} variant={a.variant ?? (i === actions.length - 1 ? 'primary' : 'outline')} loading={a.loading} onPress={a.onPress} /></Box>)}
        </Btns>
      ) : null}
    </Modal>
  );
}

export interface ConfirmDialogProps extends Omit<DialogProps, 'actions'> {
  onConfirm: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
}

/** Cancel / Confirm (use `destructive` for delete-account style prompts). */
export function ConfirmDialog({ onConfirm, onClose, confirmLabel = 'Confirm', cancelLabel = 'Cancel', destructive, loading, ...rest }: ConfirmDialogProps) {
  return <Dialog onClose={onClose} {...rest} actions={[
    { label: cancelLabel, onPress: () => onClose?.(), variant: 'outlineDark' },
    { label: confirmLabel, onPress: onConfirm, variant: destructive ? 'danger' : 'primary', loading },
  ]} />;
}
