import React from 'react';
import { Keyboard, KeyboardAvoidingView, KeyboardAvoidingViewProps, Platform, StyleProp, TouchableWithoutFeedback, View, ViewStyle } from 'react-native';

export interface KeyboardViewProps {
  style?: StyleProp<ViewStyle>;
  /** header height above this view */
  offset?: number;
  behavior?: KeyboardAvoidingViewProps['behavior'];
  dismissOnTap?: boolean;
  enabled?: boolean;
  children?: React.ReactNode;
}

export function KeyboardView({ style, offset = 0, behavior = Platform.OS === 'ios' ? 'padding' : 'height', dismissOnTap, enabled = true, children }: KeyboardViewProps) {
  const body = (
    <KeyboardAvoidingView style={[{ flex: 1 }, style]} behavior={behavior} keyboardVerticalOffset={offset} enabled={enabled}>{children}</KeyboardAvoidingView>
  );
  return dismissOnTap ? (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}><View style={{ flex: 1 }}>{body}</View></TouchableWithoutFeedback>
  ) : body;
}
