import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  Animated,
  StatusBar
} from 'react-native';
import { PanGestureHandler, PanGestureHandlerGestureEvent, GestureHandlerRootView } from 'react-native-gesture-handler';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Intro'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const introSteps = [
  {
    title: "Welcome to MOVO",
    subtitle: "Your fitness journey starts here",
    description: "Transform your life with personalized workouts and smart tracking that adapts to your goals."
  },
  {
    title: "Build Lasting Habits",
    subtitle: "Consistency is key to success",
    description: "Create sustainable routines with AI-powered recommendations and progress tracking that keeps you motivated."
  },
  {
    title: "Achieve Your Goals",
    subtitle: "Every step counts",
    description: "Reach your fitness milestones with expert guidance, community support, and rewards that celebrate your progress."
  }
];

export default function IntroScreen({ navigation }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleNext = () => {
    if (currentStep < 2) {
      // Animate out
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.8,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentStep(currentStep + 1);
        // Animate in
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    } else {
      navigation.navigate('Features');
    }
  };

  const handleSwipe = (event: PanGestureHandlerGestureEvent) => {
    const { translationX } = event.nativeEvent;
    if (translationX < -50 && currentStep < 2) {
      handleNext();
    }
  };

  const renderStepIndicator = () => {
    return (
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center',
        marginTop: 40,
        gap: 12
      }}>
        {[0, 1, 2].map((index) => (
          <View
            key={index}
            style={{
              width: index === currentStep ? 24 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: index === currentStep ? '#D8FF3E' : '#333333',
              shadowColor: index === currentStep ? '#D8FF3E' : 'transparent',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: index === currentStep ? 0.8 : 0,
              shadowRadius: index === currentStep ? 8 : 0,
              elevation: index === currentStep ? 8 : 0,
            }}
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
            opacity: 1,
          }}
          resizeMode="cover"
        />
        
        {/* Dark Overlay */}
        <View style={{
          position: 'absolute',
          width: screenWidth,
          height: screenHeight,
          backgroundColor: 'rgba(14, 14, 18, 0.7)',
        }} />

        <PanGestureHandler onGestureEvent={handleSwipe}>
          <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}>
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              }}
            >
              {/* Logo Section */}
              <View style={{ alignItems: 'center', marginBottom: 60 }}>
                
                  <Text style={{
                    color: '#D8FF3E',
                    fontSize: 28,
                    fontWeight: '900',
                    letterSpacing: 2,
                  }}>
                    MOVO
                  </Text>
                
              </View>

              {/* Content Section */}
              <View style={{ alignItems: 'center', marginBottom: 40 }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: '800',
                  textAlign: 'center',
                  marginBottom: 8,
                  letterSpacing: 0.5,
                }}>
                  {introSteps[currentStep].title}
                </Text>
                
                <Text style={{
                  color: '#D8FF3E',
                  fontSize: 16,
                  fontWeight: '600',
                  textAlign: 'center',
                  marginBottom: 20,
                  letterSpacing: 0.3,
                }}>
                  {introSteps[currentStep].subtitle}
                </Text>
                
                <Text style={{
                  color: '#A0A0A8',
                  fontSize: 16,
                  textAlign: 'center',
                  lineHeight: 24,
                  paddingHorizontal: 20,
                }}>
                  {introSteps[currentStep].description}
                </Text>
              </View>

              {/* Step Indicators */}
              {renderStepIndicator()}

              {/* Action Button */}
              <View style={{ marginTop: 50, alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={handleNext}
                  style={{
                    backgroundColor: '#D8FF3E',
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
                    color: '#0E0E12',
                    fontWeight: 'bold',
                    fontSize: 16,
                    letterSpacing: 0.5,
                  }}>
                    {currentStep === 2 ? 'Get Started' : 'Next'}
                  </Text>
                </TouchableOpacity>
                
                {currentStep < 2 && (
                  <Text style={{
                    color: '#666666',
                    fontSize: 12,
                    marginTop: 16,
                    textAlign: 'center',
                  }}>
                    Swipe right or tap Next
                  </Text>
                )}
              </View>
            </Animated.View>
          </View>
        </PanGestureHandler>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
