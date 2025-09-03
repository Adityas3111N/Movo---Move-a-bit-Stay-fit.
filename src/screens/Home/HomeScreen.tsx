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

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface DailyProgress {
  date: string;
  workoutsCompleted: number;
  mealsCompleted: number;
  caloriesBurned: number;
  caloriesConsumed: number;
  waterIntake: number;
  streak: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  reward: number;
  achieved: boolean;
  progress: number;
  target: number;
}

interface Buddy {
  id: string;
  name: string;
  avatar: string;
  currentStreak: number;
  isOnline: boolean;
  lastActivity: string;
}

export default function HomeScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState<'today' | 'progress' | 'social' | 'store'>('today');
  const [currentStreak, setCurrentStreak] = useState(7);
  const [totalCoins, setTotalCoins] = useState(1250);
  const [todayProgress, setTodayProgress] = useState({
    workoutsCompleted: 1,
    mealsCompleted: 3,
    caloriesBurned: 320,
    caloriesConsumed: 1200,
    waterIntake: 6,
    steps: 8500
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const planData = mockPlanData;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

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

    // Pulse animation for streak
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();
  }, []);

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Week',
      description: 'Complete 7 days of workouts',
      icon: '🏆',
      reward: 100,
      achieved: true,
      progress: 7,
      target: 7
    },
    {
      id: '2',
      title: 'Calorie Burner',
      description: 'Burn 1000 calories',
      icon: '🔥',
      reward: 150,
      achieved: false,
      progress: 320,
      target: 1000
    },
    {
      id: '3',
      title: 'Hydration Master',
      description: 'Drink 8 glasses of water',
      icon: '💧',
      reward: 75,
      achieved: false,
      progress: 6,
      target: 8
    }
  ];

  const buddies: Buddy[] = [
    {
      id: '1',
      name: 'Sarah',
      avatar: '👩‍💼',
      currentStreak: 12,
      isOnline: true,
      lastActivity: '2 min ago'
    },
    {
      id: '2',
      name: 'Mike',
      avatar: '👨‍💻',
      currentStreak: 8,
      isOnline: false,
      lastActivity: '1 hour ago'
    }
  ];

  const handleStartWorkout = () => {
    Alert.alert('Start Workout', 'Ready to begin your Upper Body Strength workout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Start', onPress: () => console.log('Starting workout...') }
    ]);
  };

  const handleLogMeal = () => {
    Alert.alert('Log Meal', 'Which meal would you like to log?', [
      { text: 'Breakfast', onPress: () => console.log('Logging breakfast...') },
      { text: 'Lunch', onPress: () => console.log('Logging lunch...') },
      { text: 'Dinner', onPress: () => console.log('Logging dinner...') },
      { text: 'Snack', onPress: () => console.log('Logging snack...') },
      { text: 'Cancel', style: 'cancel' }
    ]);
  };

  const renderTodayTab = () => (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {/* Welcome Section */}
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <Text style={{
          color: '#FFFFFF',
          fontSize: 24,
          fontWeight: '700',
          marginBottom: 8,
        }}>
          Good morning, {planData.userProfile.name}! 👋
        </Text>
        <Text style={{
          color: '#A0A0A8',
          fontSize: 16,
        }}>
          {today}
        </Text>
      </View>

      {/* Streak & Coins Card */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Animated.View style={{
              transform: [{ scale: pulseAnim }],
              marginRight: 12,
            }}>
              <View style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: '#D8FF3E',
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#D8FF3E',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}>
                <Text style={{ fontSize: 20 }}>🔥</Text>
              </View>
            </Animated.View>
            <View>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: '700',
              }}>
                {currentStreak} Day Streak
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
              }}>
                Keep it going!
              </Text>
            </View>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{
              color: '#FFD93D',
              fontSize: 20,
              fontWeight: '700',
            }}>
              {totalCoins}
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 12,
            }}>
              Coins
            </Text>
          </View>
        </View>
      </View>

      {/* Today's Workout */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
          }}>
            Today's Workout
          </Text>
          <View style={{
            backgroundColor: '#4ECDC4',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
          }}>
            <Text style={{
              color: '#0E0E12',
              fontSize: 10,
              fontWeight: '600',
            }}>
              Upper Body
            </Text>
          </View>
        </View>
        
        <Text style={{
          color: '#A0A0A8',
          fontSize: 14,
          marginBottom: 16,
        }}>
          Upper Body Strength • 45 minutes • 5 exercises
        </Text>

        <TouchableOpacity
          onPress={handleStartWorkout}
          style={{
            backgroundColor: '#D8FF3E',
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 20,
            alignItems: 'center',
            shadowColor: '#D8FF3E',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          <Text style={{
            color: '#0E0E12',
            fontWeight: '600',
            fontSize: 16,
          }}>
            Start Workout 💪
          </Text>
        </TouchableOpacity>
      </View>

      {/* Today's Meals */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
          }}>
            Today's Meals
          </Text>
          <Text style={{
            color: '#A0A0A8',
            fontSize: 14,
          }}>
            {todayProgress.mealsCompleted}/4 completed
          </Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
          {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map((meal, index) => (
            <View key={meal} style={{ alignItems: 'center' }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: index < todayProgress.mealsCompleted ? '#D8FF3E' : '#333333',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 16 }}>
                  {index < todayProgress.mealsCompleted ? '✓' : '○'}
                </Text>
              </View>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 12,
              }}>
                {meal}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleLogMeal}
          style={{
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
            fontSize: 16,
          }}>
            Log Meal 🍽️
          </Text>
        </TouchableOpacity>
      </View>

      {/* Progress Stats */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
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
          Today's Progress
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Calories Burned</Text>
            <Text style={{ color: '#FF6B6B', fontSize: 16, fontWeight: '600' }}>{todayProgress.caloriesBurned}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Calories Consumed</Text>
            <Text style={{ color: '#4ECDC4', fontSize: 16, fontWeight: '600' }}>{todayProgress.caloriesConsumed}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Water Intake</Text>
            <Text style={{ color: '#4ECDC4', fontSize: 16, fontWeight: '600' }}>{todayProgress.waterIntake}/8 glasses</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Steps</Text>
            <Text style={{ color: '#FFD93D', fontSize: 16, fontWeight: '600' }}>{todayProgress.steps.toLocaleString()}</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={{
          height: 8,
          backgroundColor: '#333333',
          borderRadius: 4,
          marginTop: 12,
          overflow: 'hidden',
        }}>
          <View style={{
            height: '100%',
            backgroundColor: '#D8FF3E',
            borderRadius: 4,
            width: '65%',
          }} />
        </View>
        <Text style={{
          color: '#A0A0A8',
          fontSize: 12,
          textAlign: 'center',
          marginTop: 8,
        }}>
          Daily Goal: 65% Complete
        </Text>
      </View>
    </ScrollView>
  );

  const renderProgressTab = () => (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {/* Weekly Overview */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginTop: 20,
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
          This Week
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#D8FF3E', fontSize: 24, fontWeight: '700' }}>5</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Workouts</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#4ECDC4', fontSize: 24, fontWeight: '700' }}>1,200</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Calories</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FF6B6B', fontSize: 24, fontWeight: '700' }}>225</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Minutes</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: '#FFD93D', fontSize: 24, fontWeight: '700' }}>28</Text>
            <Text style={{ color: '#A0A0A8', fontSize: 12 }}>Meals</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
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
          Achievements
        </Text>

        {achievements.map((achievement) => (
          <View key={achievement.id} style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#333333',
          }}>
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: achievement.achieved ? '#D8FF3E' : '#333333',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}>
              <Text style={{ fontSize: 20 }}>{achievement.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: '600',
                marginBottom: 4,
              }}>
                {achievement.title}
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
                marginBottom: 8,
              }}>
                {achievement.description}
              </Text>
              <View style={{
                height: 4,
                backgroundColor: '#333333',
                borderRadius: 2,
                overflow: 'hidden',
              }}>
                <View style={{
                  height: '100%',
                  backgroundColor: achievement.achieved ? '#D8FF3E' : '#4ECDC4',
                  borderRadius: 2,
                  width: `${(achievement.progress / achievement.target) * 100}%`,
                }} />
              </View>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                color: '#FFD93D',
                fontSize: 16,
                fontWeight: '600',
              }}>
                {achievement.reward}
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 10,
              }}>
                coins
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderSocialTab = () => (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {/* Buddies */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginTop: 20,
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
          Your Buddies
        </Text>

        {buddies.map((buddy) => (
          <View key={buddy.id} style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#333333',
          }}>
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: '#333333',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}>
              <Text style={{ fontSize: 24 }}>{buddy.avatar}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: '600',
                }}>
                  {buddy.name}
                </Text>
                <View style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: buddy.isOnline ? '#4ECDC4' : '#666666',
                  marginLeft: 8,
                }} />
              </View>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
              }}>
                {buddy.currentStreak} day streak • {buddy.lastActivity}
              </Text>
            </View>
            <TouchableOpacity style={{
              backgroundColor: '#333333',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 12,
            }}>
              <Text style={{
                color: '#D8FF3E',
                fontSize: 12,
                fontWeight: '600',
              }}>
                Challenge
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Leaderboard */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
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
          Weekly Leaderboard
        </Text>

        {[
          { name: 'Sarah', streak: 12, rank: 1 },
          { name: 'Mike', streak: 8, rank: 2 },
          { name: 'You', streak: 7, rank: 3 },
        ].map((user) => (
          <View key={user.rank} style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#333333',
          }}>
            <View style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: user.rank === 1 ? '#FFD93D' : user.rank === 2 ? '#C0C0C0' : '#CD7F32',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}>
              <Text style={{
                color: '#0E0E12',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {user.rank}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: '600',
              }}>
                {user.name}
              </Text>
            </View>
            <Text style={{
              color: '#D8FF3E',
              fontSize: 16,
              fontWeight: '600',
            }}>
              {user.streak} days
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderStoreTab = () => (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {/* Store Header */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#333333',
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 18,
              fontWeight: '700',
            }}>
              MOVO Store
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 14,
            }}>
              Redeem your coins for rewards
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{
              color: '#FFD93D',
              fontSize: 24,
              fontWeight: '700',
            }}>
              {totalCoins}
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 12,
            }}>
              Available
            </Text>
          </View>
        </View>
      </View>

      {/* Featured Items */}
      <View style={{
        backgroundColor: '#18181F',
        borderRadius: 16,
        padding: 20,
        marginHorizontal: 20,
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
          Featured Items
        </Text>

        {[
          { name: 'Protein Shaker', price: 500, description: 'Premium BPA-free shaker bottle' },
          { name: 'Resistance Bands', price: 800, description: 'Set of 3 resistance bands' },
          { name: 'Fitness Tracker', price: 2000, description: 'Smart fitness watch' },
        ].map((item, index) => (
          <View key={index} style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: '#333333',
          }}>
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: '#333333',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}>
              <Text style={{ fontSize: 20 }}>🎁</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: '600',
                marginBottom: 4,
              }}>
                {item.name}
              </Text>
              <Text style={{
                color: '#A0A0A8',
                fontSize: 14,
              }}>
                {item.description}
              </Text>
            </View>
            <TouchableOpacity style={{
              backgroundColor: totalCoins >= item.price ? '#D8FF3E' : '#333333',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
            }}>
              <Text style={{
                color: totalCoins >= item.price ? '#0E0E12' : '#666666',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {item.price} coins
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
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
            opacity: 0.1,
          }}
          resizeMode="cover"
        />
        
        {/* Dark Overlay */}
        <View style={{
          position: 'absolute',
          width: screenWidth,
          height: screenHeight,
          backgroundColor: 'rgba(14, 14, 18, 0.95)',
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
              fontSize: 20,
              fontWeight: '700',
              textAlign: 'center',
            }}>
              Your Fitness Journey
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
              { key: 'today', label: 'Today', icon: '🏠' },
              { key: 'progress', label: 'Progress', icon: '📊' },
              { key: 'social', label: 'Social', icon: '👥' },
              { key: 'store', label: 'Store', icon: '🛍️' },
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
                  fontSize: 12,
                  marginBottom: 4,
                }}>
                  {tab.icon}
                </Text>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: activeTab === tab.key ? '#0E0E12' : '#FFFFFF',
                }}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

                    {/* Content */}
          <View style={{ flex: 1 }}>
            {activeTab === 'today' && renderTodayTab()}
            {activeTab === 'progress' && renderProgressTab()}
            {activeTab === 'social' && renderSocialTab()}
            {activeTab === 'store' && renderStoreTab()}
          </View>
        </Animated.View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}