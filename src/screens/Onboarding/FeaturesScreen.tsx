import React from 'react';
import { View, Text } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, spacing } from '../../utils/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Features'>;

export default function FeaturesScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: colors.text, fontSize: 24, fontWeight: '600' }}>Features Screen</Text>
      <Text style={{ color: colors.subtext, marginTop: spacing(2), textAlign: 'center', paddingHorizontal: 20 }}>
        This screen will show app features
      </Text>
      <PrimaryButton title="Next" onPress={() => navigation.navigate('PersonalInfo')} />
      
    </View>
  );
}



