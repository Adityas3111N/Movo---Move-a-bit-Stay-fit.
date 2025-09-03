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
import WorkoutCard from '../../components/WorkoutCard';
import WorkoutDetailModal from '../../components/WorkoutDetailModal';
import mockWorkouts from '../../data/mockWorkouts.json';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutSelect'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface Workout {
  _id: string;
  exerciseId: string;
  name: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  equipment: string[];
  bodyParts: string[];
  targetMuscles: string[];
  secondaryMuscles: string[];
  exerciseType: string;
  difficulty: string;
  instructions: string[];
  tips: string[];
  variations: string[];
  relatedExerciseIds: string[];
  caloriesPerMinute: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function WorkoutSelectScreen({ navigation }: Props) {
  const [selectedWorkouts, setSelectedWorkouts] = useState<string[]>([]);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const workouts: Workout[] = mockWorkouts;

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

  const handleWorkoutSelect = (workout: Workout) => {
    setSelectedWorkouts(prev => {
      if (prev.includes(workout._id)) {
        return prev.filter(id => id !== workout._id);
      } else {
        if (prev.length >= 20) {
          Alert.alert('Limit Reached', 'You can select maximum 20 workouts');
          return prev;
        }
        return [...prev, workout._id];
      }
    });
  };

  const handleViewDetails = (workout: Workout) => {
    setSelectedWorkout(workout);
    setModalVisible(true);
  };

  const handleViewRelated = (workout: Workout) => {
    setSelectedWorkout(workout);
    // Modal will show the new workout details
  };

  const handleContinue = () => {
    if (selectedWorkouts.length < 10) {
      Alert.alert('Minimum Required', 'Please select at least 10 workouts to continue');
      return;
    }
    // TODO: Save selected workouts to Redux/store
    navigation.navigate('Diet');
  };

  const getRelatedWorkouts = (workout: Workout): Workout[] => {
    return workouts.filter(w => 
      workout.relatedExerciseIds.includes(w.exerciseId) && 
      w._id !== workout._id
    );
  };

  const isWorkoutSelected = (workoutId: string) => {
    return selectedWorkouts.includes(workoutId);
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
          }}
        >
          {/* Back Button - Top Left */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              position: 'absolute',
              top: 60,
              left: 24,
              zIndex: 10,
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{
              color: '#D8FF3E',
              fontSize: 14,
              fontWeight: '600',
            }}>
              ← Back
            </Text>
          </TouchableOpacity>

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
              Choose Your Workouts
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
            }}>
              Select at least 10 workouts that interest you. You can choose up to 20.
            </Text>
          </View>

          {/* Progress Indicator */}
          <View style={{ 
            paddingHorizontal: 24, 
            marginBottom: 20 
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
            }}>
              <Text style={{
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: '600',
              }}>
                Selected: {selectedWorkouts.length}/20
              </Text>
              <Text style={{
                color: selectedWorkouts.length >= 10 ? '#D8FF3E' : '#FF6B6B',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {selectedWorkouts.length >= 10 ? 'Ready to Continue' : `Need ${10 - selectedWorkouts.length} more`}
              </Text>
            </View>
            
            <View style={{
              height: 6,
              backgroundColor: '#333333',
              borderRadius: 3,
              overflow: 'hidden',
            }}>
              <View style={{
                height: '100%',
                backgroundColor: '#D8FF3E',
                borderRadius: 3,
                width: `${(selectedWorkouts.length / 20) * 100}%`,
              }} />
            </View>
          </View>

          {/* Workout List */}
          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          >
            {workouts.map((workout) => (
              <WorkoutCard
                key={workout._id}
                workout={workout}
                isSelected={isWorkoutSelected(workout._id)}
                onSelect={handleWorkoutSelect}
                onViewDetails={handleViewDetails}
              />
            ))}
          </ScrollView>

          {/* Continue Button */}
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
            <TouchableOpacity
              onPress={handleContinue}
              disabled={selectedWorkouts.length < 10}
              style={{
                backgroundColor: selectedWorkouts.length >= 10 ? '#D8FF3E' : '#333333',
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 20,
                alignItems: 'center',
                shadowColor: selectedWorkouts.length >= 10 ? '#D8FF3E' : 'transparent',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: selectedWorkouts.length >= 10 ? 0.3 : 0,
                shadowRadius: selectedWorkouts.length >= 10 ? 8 : 0,
                elevation: selectedWorkouts.length >= 10 ? 4 : 0,
              }}
            >
              <Text style={{
                color: selectedWorkouts.length >= 10 ? '#0E0E12' : '#666666',
                fontWeight: '600',
                fontSize: 14,
                letterSpacing: 0.3,
              }}>
                Continue to Diet →
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Workout Detail Modal */}
        <WorkoutDetailModal
          visible={modalVisible}
          workout={selectedWorkout}
          relatedWorkouts={selectedWorkout ? getRelatedWorkouts(selectedWorkout) : []}
          isSelected={selectedWorkout ? isWorkoutSelected(selectedWorkout._id) : false}
          onClose={() => setModalVisible(false)}
          onSelect={handleWorkoutSelect}
          onViewRelated={handleViewRelated}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}


