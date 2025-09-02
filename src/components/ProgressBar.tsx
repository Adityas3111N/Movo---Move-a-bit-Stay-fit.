import React from 'react';
import { View } from 'react-native';
import { colors, radius } from '../utils/theme';

export default function ProgressBar({ progress }: { progress: number }) {
  const pct = Math.max(0, Math.min(1, progress));
  return (
    <View style={{ height: 10, backgroundColor: colors.muted, borderRadius: radius.md, overflow: 'hidden' }}>
      <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.primary }} />
    </View>
  );
}
