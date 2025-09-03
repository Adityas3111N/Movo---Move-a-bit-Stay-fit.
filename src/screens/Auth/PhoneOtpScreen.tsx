import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  Image,
  Animated,
  StatusBar,
  Alert
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppDispatch } from '../../store/hooks';
import { setPhone, setVerified } from '../../store/features/authSlice';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function PhoneOtpScreen({ navigation }: Props) {
  const [phone, setPhoneLocal] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const dispatch = useAppDispatch();
  
  const otpInputRefs = useRef<TextInput[]>([]);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Animate in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const validatePhone = (phoneNumber: string) => {
    const phoneRegex = /^[+]?[1-9]\d{1,14}$/;
    return phoneRegex.test(phoneNumber.replace(/\s/g, ''));
  };

  const sendOtp = async () => {
    if (!validatePhone(phone)) {
      Alert.alert('Invalid Phone', 'Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      dispatch(setPhone(phone));
      setIsOtpSent(true);
      setIsLoading(false);
      setCountdown(60);
      Alert.alert('OTP Sent', `Verification code sent to ${phone}`);
    }, 1500);
  };

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const verifyOtp = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      dispatch(setVerified({ token: 'dev-token' }));
      setIsLoading(false);
      navigation.navigate('PersonalInfo');
    }, 1500);
  };

  const resendOtp = () => {
    if (countdown === 0) {
      sendOtp();
    }
  };

  const renderOtpInput = () => {
    return (
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: 12,
        marginVertical: 30
      }}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) otpInputRefs.current[index] = ref;
            }}
            style={{
              width: 50,
              height: 60,
              backgroundColor: '#18181F',
              borderWidth: 2,
              borderColor: digit ? '#D8FF3E' : '#333333',
              borderRadius: 12,
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 'bold',
              color: '#FFFFFF',
              shadowColor: digit ? '#D8FF3E' : 'transparent',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: digit ? 0.3 : 0,
              shadowRadius: digit ? 8 : 0,
              elevation: digit ? 4 : 0,
            }}
            value={digit}
            onChangeText={(value) => handleOtpChange(value, index)}
            onKeyPress={({ nativeEvent }) => handleOtpKeyPress(nativeEvent.key, index)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
          />
        ))}
      </View>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0E0E12' }}>
        <StatusBar barStyle="light-content" backgroundColor="#0E0E12" />
        
        {/* Background Image */}
        <Image
          source={require('../../../assets/images/movo1.webp')}
          style={{
            position: 'absolute',
            width: screenWidth,
            height: screenHeight,
            opacity: 0.2,
          }}
          resizeMode="cover"
        />
        
        {/* Dark Overlay */}
        <View style={{
          position: 'absolute',
          width: screenWidth,
          height: screenHeight,
          backgroundColor: 'rgba(14, 14, 18, 0.85)',
        }} />

        <Animated.View
          style={{
            flex: 1,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            paddingHorizontal: 24,
            justifyContent: 'center',
          }}
        >
          {/* Header */}
          <View style={{ alignItems: 'center', marginBottom: 50 }}>
            <Text style={{
              color: '#D8FF3E',
              fontSize: 32,
              fontWeight: '900',
              letterSpacing: 2,
              marginBottom: 8,
            }}>
              MOVO
            </Text>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: '700',
              textAlign: 'center',
              marginBottom: 8,
            }}>
              {isOtpSent ? 'Verify Your Phone' : 'Welcome Back'}
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
            }}>
              {isOtpSent 
                ? `Enter the 6-digit code sent to ${phone}`
                : 'Enter your phone number to get started'
              }
            </Text>
          </View>

          {/* Phone Input */}
          {!isOtpSent && (
            <View style={{ marginBottom: 30 }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: '600',
                marginBottom: 12,
              }}>
                Phone Number
              </Text>
              <TextInput
                placeholder="+1 (555) 123-4567"
                placeholderTextColor="#666666"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhoneLocal}
                style={{
                  backgroundColor: '#18181F',
                  borderWidth: 2,
                  borderColor: phone ? '#D8FF3E' : '#333333',
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  fontSize: 16,
                  color: '#FFFFFF',
                  shadowColor: phone ? '#D8FF3E' : 'transparent',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: phone ? 0.2 : 0,
                  shadowRadius: phone ? 8 : 0,
                  elevation: phone ? 4 : 0,
                }}
              />
            </View>
          )}

          {/* OTP Input */}
          {isOtpSent && renderOtpInput()}

          {/* Action Buttons */}
          <View style={{ gap: 16 }}>
            <TouchableOpacity
              onPress={isOtpSent ? verifyOtp : sendOtp}
              disabled={isLoading || (isOtpSent && otp.join('').length !== 6)}
              style={{
                backgroundColor: isLoading 
                  ? '#666666' 
                  : (isOtpSent && otp.join('').length === 6) || (!isOtpSent && phone)
                    ? '#D8FF3E' 
                    : '#333333',
                paddingVertical: 16,
                paddingHorizontal: 50,
                borderRadius: 25,
                alignItems: 'center',
                shadowColor: '#D8FF3E',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Text style={{
                color: isLoading ? '#999999' : '#0E0E12',
                fontWeight: 'bold',
                fontSize: 16,
                letterSpacing: 0.5,
              }}>
                {isLoading 
                  ? 'Please Wait...' 
                  : isOtpSent 
                    ? 'Verify & Continue' 
                    : 'Send OTP'
                }
              </Text>
            </TouchableOpacity>

            {/* Resend OTP */}
            {isOtpSent && (
              <TouchableOpacity
                onPress={resendOtp}
                disabled={countdown > 0}
                style={{
                  paddingVertical: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: countdown > 0 ? '#666666' : '#D8FF3E',
                  fontSize: 14,
                  fontWeight: '500',
                }}>
                  {countdown > 0 
                    ? `Resend OTP in ${countdown}s` 
                    : 'Resend OTP'
                  }
                </Text>
              </TouchableOpacity>
            )}

            {/* Back to Phone */}
            {isOtpSent && (
              <TouchableOpacity
                onPress={() => {
                  setIsOtpSent(false);
                  setOtp(['', '', '', '', '', '']);
                  setCountdown(0);
                }}
                style={{
                  paddingVertical: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#666666',
                  fontSize: 14,
                  fontWeight: '500',
                }}>
                  Change Phone Number
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Footer */}
          <View style={{ 
            alignItems: 'center', 
            marginTop: 40,
            paddingHorizontal: 20 
          }}>
            <Text style={{
              color: '#666666',
              fontSize: 12,
              textAlign: 'center',
              lineHeight: 18,
            }}>
              By continuing, you agree to our Terms of Service and Privacy Policy
            </Text>
          </View>
        </Animated.View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
