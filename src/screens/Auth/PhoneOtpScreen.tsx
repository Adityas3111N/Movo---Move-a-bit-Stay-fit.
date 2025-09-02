import React, { useState } from 'react';
import { View, TextInput, Text } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, spacing } from '../../utils/theme';
import { useAppDispatch } from '../../store/hooks';
import { setPhone, setVerified } from '../../store/features/authSlice';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export default function PhoneOtpScreen({ navigation }: Props) {
  const [phone, setPhoneLocal] = useState('');
  const [otp, setOtp] = useState('');
  const dispatch = useAppDispatch();

  const sendOtp = () => {
    // TODO: integrate MSG91/Twilio/Firebase; for now, fake success
    dispatch(setPhone(phone));
  };
  const verify = () => {
    // TODO: verify with backend; for now, fake token
    dispatch(setVerified({ token: 'dev-token' }));
    navigation.navigate('PersonalInfo');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, padding: spacing(2), gap: spacing(2) }}>
      <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800' }}>Login with Phone</Text>
      <TextInput placeholder="Phone" placeholderTextColor={colors.subtext}
        keyboardType="phone-pad" value={phone} onChangeText={setPhoneLocal}
        style={{ backgroundColor: colors.card, color: colors.text, padding: spacing(1.5), borderRadius: 12 }} />
      <PrimaryButton title="Send OTP" onPress={sendOtp} />
      <TextInput placeholder="Enter OTP" placeholderTextColor={colors.subtext}
        keyboardType="number-pad" value={otp} onChangeText={setOtp}
        style={{ backgroundColor: colors.card, color: colors.text, padding: spacing(1.5), borderRadius: 12 }} />
      <PrimaryButton title="Verify" onPress={verify} />
    </View>
  );
}
