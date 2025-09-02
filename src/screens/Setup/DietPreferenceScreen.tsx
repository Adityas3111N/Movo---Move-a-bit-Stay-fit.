import React from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '../../utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Diet'>;

export default function DietPreferenceScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 24, fontWeight: '600' }}>Diet Preferences</Text>
      <Text style={{ color: colors.subtext, marginTop: spacing(2) }}>Set your dietary preferences</Text>
    </View>
  );
}


