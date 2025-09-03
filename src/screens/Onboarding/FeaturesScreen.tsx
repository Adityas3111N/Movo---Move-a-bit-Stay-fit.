import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  ScrollView,
  Animated,
  StatusBar
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Features'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const features = [
  {
    id: 1,
    title: "AI Workout Tracking",
    subtitle: "Smart Rep Counting",
    description: "Advanced pose detection with real-time feedback. Get instant corrections and accurate rep counting powered by AI.",
    icon: "🤖",
    color: "#D8FF3E",
    gradient: ["#D8FF3E", "#B8E63E"]
  },
  {
    id: 2,
    title: "Personalized Plans",
    subtitle: "Tailored Just for You",
    description: "AI-generated workout and diet plans that adapt to your goals, preferences, and progress over time.",
    icon: "🎯",
    color: "#FF6B6B",
    gradient: ["#FF6B6B", "#FF5252"]
  },
  {
    id: 3,
    title: "Gamified Rewards",
    subtitle: "Earn While You Train",
    description: "Collect coins for every workout, streak, and milestone. Redeem rewards in our exclusive in-app store.",
    icon: "🪙",
    color: "#4ECDC4",
    gradient: ["#4ECDC4", "#26A69A"]
  },
  {
    id: 4,
    title: "Buddy System",
    subtitle: "Train Together, Win Together",
    description: "Connect with friends or get matched with workout buddies. Share streaks, challenges, and save each other's progress.",
    icon: "👥",
    color: "#A8E6CF",
    gradient: ["#A8E6CF", "#88D8A3"]
  },
  {
    id: 5,
    title: "Progress Tracking",
    subtitle: "See Your Growth",
    description: "Comprehensive analytics with beautiful charts. Track workouts, diet, weight changes, and celebrate every achievement.",
    icon: "📊",
    color: "#FFD93D",
    gradient: ["#FFD93D", "#FFC107"]
  },
  {
    id: 6,
    title: "Smart Diet Tracking",
    subtitle: "Nutrition Made Simple",
    description: "Track macros and micros effortlessly. Get smart suggestions and meal recommendations based on your goals.",
    icon: "🥗",
    color: "#FF8A80",
    gradient: ["#FF8A80", "#FF7043"]
  }
];

export default function FeaturesScreen({ navigation }: Props) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Auto-advance features every 4 seconds
    const interval = setInterval(() => {
      if (currentFeature < features.length - 1) {
        handleNext();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [currentFeature]);

  const handleNext = () => {
    if (currentFeature < features.length - 1) {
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
        Animated.timing(slideAnim, {
          toValue: -50,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentFeature(currentFeature + 1);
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
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
      });
    } else {
      navigation.navigate('Auth');
    }
  };

  const handleSkip = () => {
    navigation.navigate('Auth');
  };

  const renderFeatureCard = (feature: typeof features[0], index: number) => {
    const isActive = index === currentFeature;
    return (
      <TouchableOpacity
        key={feature.id}
        onPress={() => setCurrentFeature(index)}
        style={{
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: isActive ? feature.color : '#333333',
          justifyContent: 'center',
          alignItems: 'center',
          marginHorizontal: 8,
          shadowColor: isActive ? feature.color : 'transparent',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: isActive ? 0.8 : 0,
          shadowRadius: isActive ? 12 : 0,
          elevation: isActive ? 8 : 0,
          transform: [{ scale: isActive ? 1.1 : 1 }],
        }}
      >
        <Text style={{ fontSize: 24 }}>{feature.icon}</Text>
      </TouchableOpacity>
    );
  };

  const currentFeatureData = features[currentFeature];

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

        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={{ 
            alignItems: 'center', 
            paddingTop: 40, 
            paddingHorizontal: 24,
            marginBottom: 20 
          }}>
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
              Powerful Features
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
            }}>
              Everything you need to transform your fitness journey
            </Text>
          </View>

          {/* Feature Cards Navigation */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'center', 
            alignItems: 'center',
            marginBottom: 40,
            paddingHorizontal: 20,
          }}>
            {features.map((_, index) => renderFeatureCard(features[index], index))}
          </View>

          {/* Main Feature Display */}
          <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center' }}>
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [
                  { scale: scaleAnim },
                  { translateY: slideAnim }
                ],
              }}
            >
              {/* Feature Icon */}
              <View style={{ alignItems: 'center', marginBottom: 30 }}>
                <View style={{
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: `${currentFeatureData.color}20`,
                  borderWidth: 3,
                  borderColor: currentFeatureData.color,
                  justifyContent: 'center',
                  alignItems: 'center',
                  shadowColor: currentFeatureData.color,
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: 0.4,
                  shadowRadius: 20,
                  elevation: 10,
                }}>
                  <Text style={{ fontSize: 48 }}>{currentFeatureData.icon}</Text>
                </View>
              </View>

              {/* Feature Content */}
              <View style={{ alignItems: 'center', marginBottom: 40 }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 28,
                  fontWeight: '800',
                  textAlign: 'center',
                  marginBottom: 8,
                  letterSpacing: 0.5,
                }}>
                  {currentFeatureData.title}
                </Text>
                
                <Text style={{
                  color: currentFeatureData.color,
                  fontSize: 18,
                  fontWeight: '600',
                  textAlign: 'center',
                  marginBottom: 20,
                  letterSpacing: 0.3,
                }}>
                  {currentFeatureData.subtitle}
                </Text>
                
                <Text style={{
                  color: '#A0A0A8',
                  fontSize: 16,
                  textAlign: 'center',
                  lineHeight: 24,
                  paddingHorizontal: 20,
                }}>
                  {currentFeatureData.description}
                </Text>
              </View>

              {/* Progress Indicator */}
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'center', 
                alignItems: 'center',
                marginBottom: 40,
                gap: 8
              }}>
                {features.map((_, index) => (
                  <View
                    key={index}
                    style={{
                      width: index === currentFeature ? 24 : 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: index === currentFeature ? currentFeatureData.color : '#333333',
                      shadowColor: index === currentFeature ? currentFeatureData.color : 'transparent',
                      shadowOffset: { width: 0, height: 0 },
                      shadowOpacity: index === currentFeature ? 0.8 : 0,
                      shadowRadius: index === currentFeature ? 8 : 0,
                      elevation: index === currentFeature ? 8 : 0,
                    }}
                  />
                ))}
              </View>
            </Animated.View>
          </View>

          {/* Action Buttons */}
          <View style={{ 
            paddingHorizontal: 24, 
            paddingBottom: 40,
            gap: 16
          }}>
            <TouchableOpacity
              onPress={handleNext}
              style={{
                backgroundColor: currentFeatureData.color,
                paddingVertical: 16,
                paddingHorizontal: 50,
                borderRadius: 25,
                alignItems: 'center',
                shadowColor: currentFeatureData.color,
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
                {currentFeature === features.length - 1 ? 'Get Started' : 'Next Feature'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={handleSkip}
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
                Skip to Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}