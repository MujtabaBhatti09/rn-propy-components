import React from 'react';
import { Box, Col, Row, Text } from 'rn-propy-wind';
import { Input } from './Input';
import { Select, SelectOption } from './Select';
import { usePropyTheme } from './theme';

export type FormField =
  | { heading: string }
  | { key: string; title?: string; placeholder?: string; required?: boolean; inline?: boolean;
      type?: 'text' | 'number' | 'email' | 'phone' | 'password' | 'textarea' | 'select'; options?: SelectOption<any>[] };

export interface DynamicFormProps {
  fields: FormField[];
  values: Record<string, any>;
  onChange: (key: string, value: any) => void;
  errors?: Record<string, string | undefined>;
  /** render your own control for a field; return undefined to fall back */
  renderField?: (field: Extract<FormField, { key: string }>, value: any, set: (v: any) => void) => React.ReactNode | undefined;
}

/** Schema-driven form: headings, inline pairs (`inline: true`), text/number/select/textarea fields. */
export function DynamicForm({ fields, values, onChange, errors = {}, renderField }: DynamicFormProps) {
  const t = usePropyTheme();
  const groups: (FormField | FormField[])[] = [];
  fields.forEach((f) => {
    const last = groups[groups.length - 1];
    if ('key' in f && f.inline) {
      if (Array.isArray(last) && last.length < 2) last.push(f); else groups.push([f]);
    } else groups.push(f);
  });
  const one = (f: Extract<FormField, { key: string }>) => {
    const set = (v: any) => onChange(f.key, v);
    const custom = renderField?.(f, values[f.key], set);
    if (custom !== undefined) return custom;
    if (f.type === 'select') return <Select label={f.title} required={f.required} placeholder={f.placeholder} options={f.options ?? []} value={values[f.key]} onChange={set} error={errors[f.key]} />;
    const kb = f.type === 'number' ? 'numeric' : f.type === 'email' ? 'email-address' : f.type === 'phone' ? 'phone-pad' : 'default';
    return <Input label={f.title} required={f.required} placeholder={f.placeholder} value={values[f.key] == null ? '' : String(values[f.key])}
      onChangeText={set} keyboardType={kb} password={f.type === 'password'} multiline={f.type === 'textarea'} error={errors[f.key]} />;
  };
  return (
    <Col w="100%" gap={4}>
      {groups.map((g, i) => Array.isArray(g)
        ? <Row key={i} gap={3}>{g.map((f) => <Box key={(f as any).key} flex1>{one(f as any)}</Box>)}</Row>
        : 'heading' in g ? <Text key={i} bold fontSize={18} color={t.text}>{g.heading}</Text>
        : <Box key={g.key}>{one(g)}</Box>)}
    </Col>
  );
}
