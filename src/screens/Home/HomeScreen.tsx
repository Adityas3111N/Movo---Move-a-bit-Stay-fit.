import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '../../utils/theme';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing(2) }}>
      <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800' }}>Home</Text>
      <Text style={{ color: colors.subtext, marginTop: spacing(1) }}>Your plan, streaks, and progress will show here.</Text>
    </View>
  );
}
