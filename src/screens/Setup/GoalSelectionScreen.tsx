import React, { useState, useRef, useEffect } from 'react';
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
import { useAppDispatch } from '../../store/hooks';
import { setGoal } from '../../store/features/profileSlice';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Goal'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface Goal {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  value: 'bulking' | 'cutting' | 'wellbeing';
}

const goals: Goal[] = [
  {
    id: 'bulking',
    title: 'Bulking',
    subtitle: 'Build Muscle Mass',
    description: 'Gain lean muscle mass with strength training and calorie surplus nutrition.',
    icon: '💪',
    color: '#FF6B6B',
    value: 'bulking'
  },
  {
    id: 'cutting',
    title: 'Cutting',
    subtitle: 'Lose Weight',
    description: 'Burn fat and get lean with cardio workouts and calorie deficit nutrition.',
    icon: '🔥',
    color: '#4ECDC4',
    value: 'cutting'
  },
  {
    id: 'wellbeing',
    title: 'Wellbeing',
    subtitle: 'Stay Healthy & Happy',
    description: 'Maintain overall health with balanced workouts and mindful nutrition.',
    icon: '🌟',
    color: '#A8E6CF',
    value: 'wellbeing'
  }
];

export default function GoalSelectionScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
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

  const handleGoalSelect = (goal: Goal) => {
    setSelectedGoal(goal.id);
  };

  const handleContinue = () => {
    if (selectedGoal) {
      const goal = goals.find(g => g.id === selectedGoal);
      if (goal) {
        dispatch(setGoal(goal.value));
        navigation.navigate('WorkoutSelect');
      }
    }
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
            opacity: 0.15,
          }}
          resizeMode="cover"
        />
        
        {/* Dark Overlay */}
        <View style={{
          position: 'absolute',
          width: screenWidth,
          height: screenHeight,
          backgroundColor: 'rgba(14, 14, 18, 0.9)',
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
          <View style={{ 
            alignItems: 'center', 
            marginBottom: 50 
          }}>
            <Text style={{
              color: '#D8FF3E',
              fontSize: 28,
              fontWeight: '900',
              letterSpacing: 1.5,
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
              What's Your Goal?
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
            }}>
              Choose your primary fitness objective to personalize your journey
            </Text>
          </View>

          {/* Goal Options */}
          <View style={{ gap: 20, marginBottom: 50 }}>
            {goals.map((goal, index) => (
              <TouchableOpacity
                key={goal.id}
                onPress={() => handleGoalSelect(goal)}
                style={{
                  backgroundColor: selectedGoal === goal.id ? goal.color : '#18181F',
                  borderRadius: 20,
                  padding: 24,
                  borderWidth: 2,
                  borderColor: selectedGoal === goal.id ? goal.color : '#333333',
                  shadowColor: selectedGoal === goal.id ? goal.color : 'transparent',
                  shadowOffset: { width: 0, height: 0 },
                  shadowOpacity: selectedGoal === goal.id ? 0.3 : 0,
                  shadowRadius: selectedGoal === goal.id ? 12 : 0,
                  elevation: selectedGoal === goal.id ? 8 : 0,
                  transform: [{ scale: selectedGoal === goal.id ? 1.02 : 1 }],
                }}
              >
                <View style={{ 
                  flexDirection: 'row', 
                  alignItems: 'center', 
                  marginBottom: 12 
                }}>
                  <View style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: selectedGoal === goal.id ? '#0E0E12' : '#333333',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 16,
                  }}>
                    <Text style={{ fontSize: 28 }}>{goal.icon}</Text>
                  </View>
                  
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 20,
                      fontWeight: '700',
                      color: selectedGoal === goal.id ? '#0E0E12' : '#FFFFFF',
                      marginBottom: 4,
                    }}>
                      {goal.title}
                    </Text>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: '600',
                      color: selectedGoal === goal.id ? '#0E0E12' : goal.color,
                    }}>
                      {goal.subtitle}
                    </Text>
                  </View>

                  {/* Selection Indicator */}
                  <View style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: selectedGoal === goal.id ? '#0E0E12' : '#666666',
                    backgroundColor: selectedGoal === goal.id ? '#0E0E12' : 'transparent',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    {selectedGoal === goal.id && (
                      <View style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: goal.color,
                      }} />
                    )}
                  </View>
                </View>

                <Text style={{
                  fontSize: 14,
                  color: selectedGoal === goal.id ? '#0E0E12' : '#A0A0A8',
                  lineHeight: 20,
                  marginLeft: 76,
                }}>
                  {goal.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            onPress={handleContinue}
            disabled={!selectedGoal}
            style={{
              backgroundColor: selectedGoal ? '#D8FF3E' : '#333333',
              paddingVertical: 18,
              paddingHorizontal: 32,
              borderRadius: 28,
              alignItems: 'center',
              borderWidth: 2,
              borderColor: selectedGoal ? '#D8FF3E' : '#333333',
              shadowColor: selectedGoal ? '#D8FF3E' : 'transparent',
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: selectedGoal ? 0.4 : 0,
              shadowRadius: selectedGoal ? 12 : 0,
              elevation: selectedGoal ? 8 : 0,
            }}
          >
            <Text style={{
              color: selectedGoal ? '#0E0E12' : '#666666',
              fontWeight: '700',
              fontSize: 16,
              letterSpacing: 0.5,
            }}>
              Continue to Workouts →
            </Text>
          </TouchableOpacity>

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              paddingVertical: 16,
              alignItems: 'center',
              marginTop: 20,
            }}
          >
            <Text style={{
              color: '#666666',
              fontSize: 14,
              fontWeight: '500',
            }}>
              ← Back to Personal Info
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}


