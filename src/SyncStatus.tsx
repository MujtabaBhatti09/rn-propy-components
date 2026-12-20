import React from 'react';
import { ActivityIndicator } from 'react-native';
import { Row, Text, TouchableBox } from 'rn-propy-wind';
import { usePropyTheme } from './theme';

export interface SyncStatusProps {
  syncing?: boolean;
  /** items waiting to upload */
  pending?: number;
  lastSyncedLabel?: string;
  error?: string;
  onPress?: () => void;
  labels?: { syncing?: string; pending?: (n: number) => string; synced?: string };
}

/** Offline-sync banner: syncing / pending count / error / synced. Tappable to retry. */
export function SyncStatus({ syncing, pending = 0, lastSyncedLabel, error, onPress, labels = {} }: SyncStatusProps) {
  const t = usePropyTheme();
  const state = error ? 'error' : syncing ? 'syncing' : pending > 0 ? 'pending' : 'synced';
  const color = { error: t.danger, syncing: t.primary, pending: t.warning, synced: t.success }[state];
  const text = state === 'error' ? error : state === 'syncing' ? labels.syncing ?? 'Syncing…'
    : state === 'pending' ? (labels.pending ?? ((n) => `${n} item${n > 1 ? 's' : ''} waiting to sync`))(pending)
    : labels.synced ?? `Synced${lastSyncedLabel ? ` · ${lastSyncedLabel}` : ''}`;
  return (
    <TouchableBox disabled={!onPress || syncing} onPress={onPress} activeOpacity={0.8}>
      <Row itemsCenter gap={2} px={3} py={2} rounded="lg" bg={t.inputBg}>
        {syncing ? <ActivityIndicator size="small" color={color} /> : <Row w="8px" h="8px" rounded="full" bg={color} />}
        <Text flex1 fontSize={12} color={t.text}>{text}</Text>
        {onPress && !syncing && state !== 'synced' ? <Text fontSize={12} bold color={color}>Sync</Text> : null}
      </Row>
    </TouchableBox>
  );
}
