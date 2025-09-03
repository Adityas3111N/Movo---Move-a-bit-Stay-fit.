import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  Image,
  Animated,
  StatusBar
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Congratulations'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function CongratulationsScreen({ navigation }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate in
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(confettiAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleContinue = () => {
    navigation.navigate('PlanGeneration');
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
          backgroundColor: 'rgba(14, 14, 18, 0.8)',
        }} />

        <Animated.View
          style={{
            flex: 1,
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim }
            ],
          }}
        >
          {/* Confetti Animation */}
          <Animated.View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: confettiAnim,
            }}
          >
            {[...Array(20)].map((_, index) => (
              <Animated.View
                key={index}
                style={{
                  position: 'absolute',
                  width: 8,
                  height: 8,
                  backgroundColor: ['#D8FF3E', '#FF6B6B', '#4ECDC4', '#FFD93D'][index % 4],
                  borderRadius: 4,
                  left: Math.random() * screenWidth,
                  top: Math.random() * screenHeight,
                  transform: [
                    {
                      rotate: confettiAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '360deg'],
                      }),
                    },
                    {
                      scale: confettiAnim.interpolate({
                        inputRange: [0, 0.5, 1],
                        outputRange: [0, 1.2, 0.8],
                      }),
                    },
                  ],
                }}
              />
            ))}
          </Animated.View>

          {/* Main Content */}
          <View style={{ 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center',
            paddingHorizontal: 24 
          }}>
            {/* Success Icon */}
            <Animated.View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: '#D8FF3E',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 40,
                shadowColor: '#D8FF3E',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.5,
                shadowRadius: 20,
                elevation: 20,
                transform: [
                  {
                    scale: scaleAnim.interpolate({
                      inputRange: [0.8, 1],
                      outputRange: [0.8, 1.1],
                    }),
                  },
                ],
              }}
            >
              <Text style={{
                fontSize: 60,
                color: '#0E0E12',
                fontWeight: 'bold',
              }}>
                ✓
              </Text>
            </Animated.View>

            {/* Title */}
            <Text style={{
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: '800',
              textAlign: 'center',
              marginBottom: 16,
              letterSpacing: 1,
            }}>
              Congratulations!
            </Text>

            {/* Subtitle */}
            <Text style={{
              color: '#D8FF3E',
              fontSize: 20,
              fontWeight: '600',
              textAlign: 'center',
              marginBottom: 24,
              letterSpacing: 0.5,
            }}>
              You're All Set! 🎉
            </Text>

            {/* Description */}
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
              marginBottom: 40,
              paddingHorizontal: 20,
            }}>
              Only 10% of humans take the first step towards a healthier lifestyle. You are one of them! Your personalized fitness and nutrition plan is ready.
            </Text>

            {/* Stats Cards */}
            <View style={{ 
              width: '100%', 
              marginBottom: 40 
            }}>
              <View style={{
                backgroundColor: 'rgba(216, 255, 62, 0.1)',
                borderRadius: 16,
                padding: 20,
                borderWidth: 1,
                borderColor: 'rgba(216, 255, 62, 0.3)',
                marginBottom: 16,
              }}>
                <View style={{ 
                  flexDirection: 'row', 
                  justifyContent: 'space-between',
                  alignItems: 'center' 
                }}>
                  <View>
                    <Text style={{
                      color: '#D8FF3E',
                      fontSize: 24,
                      fontWeight: '700',
                    }}>
                      6
                    </Text>
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: '600',
                    }}>
                      Workout Days
                    </Text>
                  </View>
                  <View>
                    <Text style={{
                      color: '#D8FF3E',
                      fontSize: 24,
                      fontWeight: '700',
                    }}>
                      28
                    </Text>
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: '600',
                    }}>
                      Meals Planned
                    </Text>
                  </View>
                  <View>
                    <Text style={{
                      color: '#D8FF3E',
                      fontSize: 24,
                      fontWeight: '700',
                    }}>
                      12
                    </Text>
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: '600',
                    }}>
                      Week Plan
                    </Text>
                  </View>
                </View>
              </View>

              <View style={{
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
                borderRadius: 16,
                padding: 20,
                borderWidth: 1,
                borderColor: 'rgba(255, 107, 107, 0.3)',
              }}>
                <Text style={{
                  color: '#FF6B6B',
                  fontSize: 16,
                  fontWeight: '600',
                  textAlign: 'center',
                  marginBottom: 8,
                }}>
                  Your Goal: Cutting
                </Text>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 14,
                  textAlign: 'center',
                  lineHeight: 20,
                }}>
                  Personalized workout and diet plan designed to help you achieve your cutting goals with optimal results.
                </Text>
              </View>
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              onPress={handleContinue}
              style={{
                backgroundColor: '#D8FF3E',
                paddingVertical: 18,
                paddingHorizontal: 50,
                borderRadius: 25,
                alignItems: 'center',
                shadowColor: '#D8FF3E',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
                width: '100%',
              }}
            >
              <Text style={{
                color: '#0E0E12',
                fontWeight: 'bold',
                fontSize: 18,
                letterSpacing: 0.5,
              }}>
                View Your Plan →
              </Text>
            </TouchableOpacity>

            {/* Bottom Text */}
            <Text style={{
              color: '#666666',
              fontSize: 12,
              textAlign: 'center',
              marginTop: 20,
              paddingHorizontal: 20,
            }}>
              Your journey to a healthier, fitter you starts now!
            </Text>
          </View>
        </Animated.View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
