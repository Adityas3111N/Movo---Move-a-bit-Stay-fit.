import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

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

interface WorkoutCardProps {
  workout: Workout;
  isSelected: boolean;
  onSelect: (workout: Workout) => void;
  onViewDetails: (workout: Workout) => void;
}

export default function WorkoutCard({ workout, isSelected, onSelect, onViewDetails }: WorkoutCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#4ECDC4';
      case 'intermediate': return '#FFD93D';
      case 'advanced': return '#FF6B6B';
      default: return '#A0A0A8';
    }
  };

  const getExerciseTypeColor = (type: string) => {
    switch (type) {
      case 'strength': return '#FF6B6B';
      case 'cardio': return '#4ECDC4';
      case 'flexibility': return '#A8E6CF';
      default: return '#A0A0A8';
    }
  };

  return (
    <TouchableOpacity
      onPress={() => onSelect(workout)}
      style={{
        backgroundColor: isSelected ? '#D8FF3E' : '#18181F',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: isSelected ? '#D8FF3E' : '#333333',
        shadowColor: isSelected ? '#D8FF3E' : 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: isSelected ? 0.3 : 0,
        shadowRadius: isSelected ? 8 : 0,
        elevation: isSelected ? 4 : 0,
        transform: [{ scale: isSelected ? 1.02 : 1 }],
      }}
    >
      {/* Header */}
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 12 
      }}>
        <View style={{
          width: 60,
          height: 60,
          borderRadius: 12,
          backgroundColor: isSelected ? '#0E0E12' : '#333333',
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 12,
          overflow: 'hidden',
        }}>
          <Image
            source={{ uri: workout.imageUrl }}
            style={{
              width: '100%',
              height: '100%',
            }}
            resizeMode="cover"
          />
        </View>
        
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: isSelected ? '#0E0E12' : '#FFFFFF',
            marginBottom: 4,
          }}>
            {workout.name}
          </Text>
          
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 4 }}>
            <View style={{
              backgroundColor: getExerciseTypeColor(workout.exerciseType),
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 8,
            }}>
              <Text style={{
                fontSize: 10,
                fontWeight: '600',
                color: '#0E0E12',
                textTransform: 'capitalize',
              }}>
                {workout.exerciseType}
              </Text>
            </View>
            
            <View style={{
              backgroundColor: getDifficultyColor(workout.difficulty),
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 8,
            }}>
              <Text style={{
                fontSize: 10,
                fontWeight: '600',
                color: '#0E0E12',
                textTransform: 'capitalize',
              }}>
                {workout.difficulty}
              </Text>
            </View>
          </View>
          
          <Text style={{
            fontSize: 12,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            {workout.caloriesPerMinute} cal/min
          </Text>
        </View>

        {/* Selection Indicator */}
        <View style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          borderWidth: 2,
          borderColor: isSelected ? '#0E0E12' : '#666666',
          backgroundColor: isSelected ? '#0E0E12' : 'transparent',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          {isSelected && (
            <View style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: '#D8FF3E',
            }} />
          )}
        </View>
      </View>

      {/* Description */}
      <Text style={{
        fontSize: 14,
        color: isSelected ? '#0E0E12' : '#A0A0A8',
        lineHeight: 20,
        marginBottom: 12,
      }}>
        {workout.description}
      </Text>

      {/* Body Parts */}
      <View style={{ 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 6, 
        marginBottom: 12 
      }}>
        {workout.bodyParts.slice(0, 3).map((part, index) => (
          <View
            key={index}
            style={{
              backgroundColor: isSelected ? '#0E0E12' : '#333333',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
            }}
          >
            <Text style={{
              fontSize: 10,
              color: isSelected ? '#D8FF3E' : '#A0A0A8',
            }}>
              {part}
            </Text>
          </View>
        ))}
        {workout.bodyParts.length > 3 && (
          <View style={{
            backgroundColor: isSelected ? '#0E0E12' : '#333333',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
          }}>
            <Text style={{
              fontSize: 10,
              color: isSelected ? '#D8FF3E' : '#A0A0A8',
            }}>
              +{workout.bodyParts.length - 3}
            </Text>
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <TouchableOpacity
          onPress={() => onViewDetails(workout)}
          style={{
            backgroundColor: isSelected ? '#0E0E12' : '#333333',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: isSelected ? '#D8FF3E' : '#FFFFFF',
          }}>
            View Details
          </Text>
        </TouchableOpacity>

        <Text style={{
          fontSize: 12,
          color: isSelected ? '#0E0E12' : '#666666',
        }}>
          {workout.equipment[0] === 'None' ? 'No Equipment' : workout.equipment[0]}
        </Text>
      </View>
    </TouchableOpacity>
  );
}