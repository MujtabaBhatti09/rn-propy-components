import React from 'react';
import { Badge, BadgeProps, BadgeVariant } from './Badge';

const DEFAULT_MAP: Record<string, BadgeVariant> = {
  pending: 'warning', approved: 'success', completed: 'success', rejected: 'danger',
  'in process': 'info', 'fee unpaid': 'warning',
};

export interface StatusChipProps extends Omit<BadgeProps, 'text' | 'variant'> {
  /** Common words autocomplete; any string works. */
  status: '  Pending' | ' Approved' | ' Completed' | ' Rejected' | 'In Process' | 'Fee Unpaid' | (string & {});
  /** override / extend the status → variant mapping (keys lowercase) */
  map?: Record<string, BadgeVariant>;
}

/** <StatusChip status="Approved" /> — maps common status words to Badge variants. */
export function StatusChip({ status, map, ...rest }: StatusChipProps) {
  const variant = { ...DEFAULT_MAP, ...map }[status.toLowerCase()] ?? 'neutral';
  return <Badge text={status} variant={variant} {...rest} />;
}
