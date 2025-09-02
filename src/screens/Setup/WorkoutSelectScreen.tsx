import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '../../utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutSelect'>;

export default function WorkoutSelectScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 24, fontWeight: '600' }}>Workout Selection</Text>
      <Text style={{ color: colors.subtext, marginTop: spacing(2) }}>Select your workout preferences</Text>
    </View>
  );
}


