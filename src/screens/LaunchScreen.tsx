import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { colors, spacing } from '../utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Launch'>;

export default function LaunchScreen({ navigation }: Props) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Intro'), 800);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 28, fontWeight: '800', letterSpacing: 1 }}>Movo</Text>
      <Text style={{ color: colors.subtext, marginTop: spacing(1) }}>MOVE A BIT, STAY FIT</Text>
    </View>
  );
}
