import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  Image,
  Animated,
  StatusBar,
  ScrollView,
  Alert
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import mockPlanData from '../../data/mockPlanData.json';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'PlanGeneration'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface Workout {
  workoutId: string;
  name: string;
  sets: number;
  reps: number;
  duration: number;
  restTime: number;
  order: number;
  calories: number;
  difficulty: string;
}

interface Meal {
  mealType: string;
  dietId: string;
  name: string;
  portion: number;
  order: number;
  calories: number;
  time: string;
}

interface DayPlan {
  dayName: string;
  focus: string;
  totalDuration: number;
  workouts: Workout[];
  meals: Meal[];
}

export default function PlanGenerationScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'workouts' | 'meals'>('overview');
  const [selectedDay, setSelectedDay] = useState<string>('monday');
  const [isPlanSaved, setIsPlanSaved] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const planData = mockPlanData;
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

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

  const handleSavePlan = () => {
    setIsPlanSaved(true);
    Alert.alert(
      'Plan Saved! 🎉',
      'Your personalized fitness and nutrition plan has been saved successfully. You can now start your journey!',
      [
        {
          text: 'Start My Journey',
          onPress: () => navigation.navigate('Home'),
        }
      ]
    );
  };

  const handleCustomize = () => {
    Alert.alert(
      'Customize Plan',
      'Would you like to customize your workouts or meals?',
      [
        { text: 'Customize Workouts', onPress: () => setActiveTab('workouts') },
        { text: 'Customize Meals', onPress: () => setActiveTab('meals') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const getDayPlan = (day: string): DayPlan => {
    const workoutDay = planData.workoutPlan.weeklySchedule[day as keyof typeof planData.workoutPlan.weeklySchedule];
    const mealDay = planData.dietPlan.weeklySchedule[day as keyof typeof planData.dietPlan.weeklySchedule];
    
    return {
      dayName: workoutDay.dayName,
      focus: workoutDay.focus,
      totalDuration: workoutDay.totalDuration,
      workouts: workoutDay.workouts,
      meals: mealDay.meals
    };
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#4ECDC4';
      case 'intermediate': return '#FFD93D';
      case 'advanced': return '#FF6B6B';
      default: return '#A0A0A8';
    }
  };

  const getMealTypeColor = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return '#FFD93D';
      case 'lunch': return '#4ECDC4';
      case 'dinner': return '#FF6B6B';
      case 'snack': return '#A8E6CF';
      default: return '#A0A0A8';
    }
  };

  const renderOverview = () => (
    <View style={{ paddingHorizontal: 20 }}>
      {/* User Profile Card */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <Text style={{
          color: '#FFFFFF',
          fontSize: 18,
          fontWeight: '700',
          marginBottom: 12,
        }}>
          Your Profile
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ color: '#A0A0A8', fontSize: 14 }}>Name</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>{planData.userProfile.name}</Text>
          </View>
          <View>
            <Text style={{ color: '#A0A0A8', fontSize: 14 }}>Goal</Text>
            <Text style={{ color: '#D8FF3E', fontSize: 16, fontWeight: '600', textTransform: 'capitalize' }}>{planData.userProfile.goal}</Text>
          </View>
          <View>
            <Text style={{ color: '#A0A0A8', fontSize: 14 }}>BMI</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>{planData.userProfile.bmi}</Text>
          </View>
        </View>
      </View>

      {/* Weekly Stats */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <Text style={{
          color: '#FFFFFF',
          fontSize: 18,
          fontWeight: '700',
          marginBottom: 16,
        }}>
          Weekly Overview
        </Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#D8FF3E', fontSize: 24, fontWeight: '700' }}>{planData.workoutPlan.weeklyStats.totalWorkouts}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Workouts</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#4ECDC4', fontSize: 24, fontWeight: '700' }}>{planData.workoutPlan.weeklyStats.totalDuration}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Minutes</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FF6B6B', fontSize: 24, fontWeight: '700' }}>{planData.workoutPlan.weeklyStats.totalCalories}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Calories</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FFD93D', fontSize: 24, fontWeight: '700' }}>{planData.dietPlan.weeklyStats.totalMeals}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Meals</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#A8E6CF', fontSize: 24, fontWeight: '700' }}>{planData.dietPlan.weeklyStats.averageCalories}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Avg Calories</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#D8FF3E', fontSize: 24, fontWeight: '700' }}>{planData.workoutPlan.totalDuration}</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Weeks</Text>
          </View>
        </View>
      </View>

      {/* Macro Targets */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <Text style={{
          color: '#FFFFFF',
          fontSize: 18,
          fontWeight: '700',
          marginBottom: 16,
        }}>
          Daily Macro Targets
        </Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#4ECDC4', fontSize: 20, fontWeight: '700' }}>{planData.dietPlan.macroTargets.protein}g</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Protein</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FFD93D', fontSize: 20, fontWeight: '700' }}>{planData.dietPlan.macroTargets.carbs}g</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Carbs</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FF6B6B', fontSize: 20, fontWeight: '700' }}>{planData.dietPlan.macroTargets.fat}g</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Fat</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#A8E6CF', fontSize: 20, fontWeight: '700' }}>{planData.dietPlan.macroTargets.fiber}g</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Fiber</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderWorkouts = () => (
    <View style={{ paddingHorizontal: 20 }}>
      {/* Day Selector */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 20 }}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {days.map((day) => {
          const dayPlan = getDayPlan(day);
          return (
            <TouchableOpacity
              key={day}
              onPress={() => setSelectedDay(day)}
              style={{
                backgroundColor: selectedDay === day ? '#D8FF3E' : '#18181F',
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderRadius: 20,
                marginRight: 12,
                borderWidth: 1,
                borderColor: selectedDay === day ? '#D8FF3E' : '#333333',
              }}
            >
              <Text style={{
                color: selectedDay === day ? '#0E0E12' : '#FFFFFF',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {dayPlan.dayName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Day Workouts */}
      {(() => {
        const dayPlan = getDayPlan(selectedDay);
        return (
          <View>
            <View style={{
              backgroundColor: '#18181F',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderWidth: 1,
              borderColor: '#333333',
            }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: '700',
                marginBottom: 8,
              }}>
                {dayPlan.dayName} - {dayPlan.focus}
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
              }}>
                {dayPlan.totalDuration} minutes • {dayPlan.workouts.length} exercises
              </Text>
            </View>

            {dayPlan.workouts.map((workout, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#18181F',
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: '#333333',
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{
                    color: '#FFFFFF',
                    fontSize: 16,
                    fontWeight: '600',
                  }}>
                    {workout.name}
                  </Text>
                  <View style={{
                    backgroundColor: getDifficultyColor(workout.difficulty),
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 8,
                  }}>
                    <Text style={{
                      color: '#0E0E12',
                      fontSize: 10,
                      fontWeight: '600',
                      textTransform: 'capitalize',
                    }}>
                      {workout.difficulty}
                    </Text>
                  </View>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Sets x Reps</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>{workout.sets} x {workout.reps}</Text>
                  </View>
                  <View>
                    <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Duration</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>{workout.duration} min</Text>
                  </View>
                  <View>
                    <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Rest</Text>
                    <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>{workout.restTime}s</Text>
                  </View>
                  <View>
                    <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Calories</Text>
                    <Text style={{ color: '#D8FF3E', fontSize: 14, fontWeight: '600' }}>{workout.calories}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        );
      })()}
    </View>
  );

  const renderMeals = () => (
    <View style={{ paddingHorizontal: 20 }}>
      {/* Day Selector */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 20 }}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {days.map((day) => {
          const dayPlan = getDayPlan(day);
          return (
            <TouchableOpacity
              key={day}
              onPress={() => setSelectedDay(day)}
              style={{
                backgroundColor: selectedDay === day ? '#D8FF3E' : '#18181F',
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderRadius: 20,
                marginRight: 12,
                borderWidth: 1,
                borderColor: selectedDay === day ? '#D8FF3E' : '#333333',
              }}
            >
              <Text style={{
                color: selectedDay === day ? '#0E0E12' : '#FFFFFF',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {dayPlan.dayName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Day Meals */}
      {(() => {
        const dayPlan = getDayPlan(selectedDay);
        const totalCalories = dayPlan.meals.reduce((sum, meal) => sum + meal.calories, 0);
        
        return (
          <View>
            <View style={{
              backgroundColor: '#18181F',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderWidth: 1,
              borderColor: '#333333',
            }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: '700',
                marginBottom: 8,
              }}>
                {dayPlan.dayName} Meals
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
              }}>
                {dayPlan.meals.length} meals • {totalCalories} calories
              </Text>
            </View>

            {dayPlan.meals.map((meal, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: '#18181F',
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: '#333333',
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{
                      backgroundColor: getMealTypeColor(meal.mealType),
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 8,
                      marginRight: 12,
                    }}>
                      <Text style={{
                        color: '#0E0E12',
                        fontSize: 10,
                        fontWeight: '600',
                        textTransform: 'capitalize',
                      }}>
                        {meal.mealType}
                      </Text>
                    </View>
                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 16,
                      fontWeight: '600',
                    }}>
                      {meal.name}
                    </Text>
                  </View>
                  <Text style={{
                    color: '#D8FF3E',
                    fontSize: 14,
                    fontWeight: '600',
                  }}>
                    {meal.calories} cal
                  </Text>
                </View>
                
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: '#A0A0A8', fontSize: 12 }}>
                    Time: {meal.time}
                  </Text>
                  <Text style={{ color: '#A0A0A8', fontSize: 12 }}>
                    Portion: {meal.portion}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        );
      })()}
    </View>
  );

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
          }}
        >
          {/* Header */}
          <View style={{ 
            alignItems: 'center', 
            paddingTop: 20, 
            paddingHorizontal: 24,
            marginBottom: 20 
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
              Your Personalized Plan
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
            }}>
              {planData.workoutPlan.planName} • {planData.workoutPlan.totalDuration} weeks
            </Text>
          </View>

          {/* Tabs */}
          <View style={{
            flexDirection: 'row',
            marginHorizontal: 20,
            marginBottom: 20,
            backgroundColor: '#18181F',
            borderRadius: 12,
            padding: 4,
          }}>
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'workouts', label: 'Workouts' },
              { key: 'meals', label: 'Meals' },
            ].map((tab) => (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setActiveTab(tab.key as any)}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  borderRadius: 8,
                  backgroundColor: activeTab === tab.key ? '#D8FF3E' : 'transparent',
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: activeTab === tab.key ? '#0E0E12' : '#FFFFFF',
                }}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Content */}
          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          >
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'workouts' && renderWorkouts()}
            {activeTab === 'meals' && renderMeals()}
          </ScrollView>

          {/* Bottom Actions */}
          <View style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: '#0E0E12',
            paddingHorizontal: 24,
            paddingTop: 16,
            paddingBottom: 40,
            borderTopWidth: 1,
            borderTopColor: '#333333',
          }}>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={handleCustomize}
                style={{
                  flex: 1,
                  backgroundColor: '#333333',
                  paddingVertical: 12,
                  paddingHorizontal: 24,
                  borderRadius: 20,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontWeight: '600',
                  fontSize: 14,
                }}>
                  Customize
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={handleSavePlan}
                disabled={isPlanSaved}
                style={{
                  flex: 1,
                  backgroundColor: isPlanSaved ? '#333333' : '#D8FF3E',
                  paddingVertical: 12,
                  paddingHorizontal: 24,
                  borderRadius: 20,
                  alignItems: 'center',
                  shadowColor: isPlanSaved ? 'transparent' : '#D8FF3E',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: isPlanSaved ? 0 : 0.3,
                  shadowRadius: isPlanSaved ? 0 : 8,
                  elevation: isPlanSaved ? 0 : 4,
                }}
              >
                <Text style={{
                  color: isPlanSaved ? '#666666' : '#0E0E12',
                  fontWeight: '600',
                  fontSize: 14,
                }}>
                  {isPlanSaved ? 'Saved!' : 'Save Plan'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}