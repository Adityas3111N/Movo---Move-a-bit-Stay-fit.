import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Dimensions,
  Animated
} from 'react-native';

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

interface WorkoutDetailModalProps {
  visible: boolean;
  workout: Workout | null;
  relatedWorkouts: Workout[];
  isSelected: boolean;
  onClose: () => void;
  onSelect: (workout: Workout) => void;
  onViewRelated: (workout: Workout) => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function WorkoutDetailModal({ 
  visible, 
  workout, 
  relatedWorkouts, 
  isSelected, 
  onClose, 
  onSelect, 
  onViewRelated 
}: WorkoutDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'instructions' | 'tips' | 'variations'>('instructions');

  if (!workout) return null;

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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'instructions':
        return (
          <View>
            {workout.instructions.map((instruction, index) => (
              <View key={index} style={{ 
                flexDirection: 'row', 
                marginBottom: 12,
                paddingLeft: 8,
              }}>
                <View style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: '#D8FF3E',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#0E0E12',
                  }}>
                    {index + 1}
                  </Text>
                </View>
                <Text style={{
                  flex: 1,
                  fontSize: 14,
                  color: '#FFFFFF',
                  lineHeight: 20,
                }}>
                  {instruction}
                </Text>
              </View>
            ))}
          </View>
        );
      
      case 'tips':
        return (
          <View>
            {workout.tips.map((tip, index) => (
              <View key={index} style={{ 
                flexDirection: 'row', 
                marginBottom: 12,
                paddingLeft: 8,
              }}>
                <View style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: '#4ECDC4',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#0E0E12',
                  }}>
                    💡
                  </Text>
                </View>
                <Text style={{
                  flex: 1,
                  fontSize: 14,
                  color: '#FFFFFF',
                  lineHeight: 20,
                }}>
                  {tip}
                </Text>
              </View>
            ))}
          </View>
        );
      
      case 'variations':
        return (
          <View>
            {workout.variations.map((variation, index) => (
              <View key={index} style={{ 
                flexDirection: 'row', 
                marginBottom: 12,
                paddingLeft: 8,
              }}>
                <View style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: '#A8E6CF',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                  <Text style={{
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#0E0E12',
                  }}>
                    ⭐
                  </Text>
                </View>
                <Text style={{
                  flex: 1,
                  fontSize: 14,
                  color: '#FFFFFF',
                  lineHeight: 20,
                }}>
                  {variation}
                </Text>
              </View>
            ))}
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={{ 
        flex: 1, 
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
      }}>
        <View style={{
          height: screenHeight * 0.85,
          backgroundColor: '#0E0E12',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 20,
        }}>
          {/* Header */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: '#333333',
          }}>
          <TouchableOpacity onPress={onClose}>
            <Text style={{
              fontSize: 16,
              color: '#D8FF3E',
              fontWeight: '600',
            }}>
              ← Close
            </Text>
          </TouchableOpacity>
          
          <Text style={{
            fontSize: 18,
            fontWeight: '700',
            color: '#FFFFFF',
          }}>
            Workout Details
          </Text>
          
          <TouchableOpacity
            onPress={() => onSelect(workout)}
            style={{
              backgroundColor: isSelected ? '#D8FF3E' : '#333333',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 20,
            }}
          >
            <Text style={{
              fontSize: 12,
              fontWeight: '600',
              color: isSelected ? '#0E0E12' : '#FFFFFF',
            }}>
              {isSelected ? 'Selected' : 'Select'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {/* Workout Image */}
          <View style={{
            height: 200,
            margin: 20,
            borderRadius: 16,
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

          {/* Workout Info */}
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Text style={{
              fontSize: 24,
              fontWeight: '800',
              color: '#FFFFFF',
              marginBottom: 8,
            }}>
              {workout.name}
            </Text>
            
            <Text style={{
              fontSize: 16,
              color: '#A0A0A8',
              lineHeight: 24,
              marginBottom: 16,
            }}>
              {workout.description}
            </Text>

            {/* Tags */}
            <View style={{ 
              flexDirection: 'row', 
              flexWrap: 'wrap', 
              gap: 8, 
              marginBottom: 20 
            }}>
              <View style={{
                backgroundColor: getExerciseTypeColor(workout.exerciseType),
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#0E0E12',
                  textTransform: 'capitalize',
                }}>
                  {workout.exerciseType}
                </Text>
              </View>
              
              <View style={{
                backgroundColor: getDifficultyColor(workout.difficulty),
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#0E0E12',
                  textTransform: 'capitalize',
                }}>
                  {workout.difficulty}
                </Text>
              </View>
              
              <View style={{
                backgroundColor: '#333333',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 12,
              }}>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#FFFFFF',
                }}>
                  {workout.caloriesPerMinute} cal/min
                </Text>
              </View>
            </View>

            {/* Body Parts */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 8,
              }}>
                Target Areas
              </Text>
              <View style={{ 
                flexDirection: 'row', 
                flexWrap: 'wrap', 
                gap: 8 
              }}>
                {workout.bodyParts.map((part, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#333333',
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 12,
                    }}
                  >
                    <Text style={{
                      fontSize: 12,
                      color: '#FFFFFF',
                    }}>
                      {part}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Equipment */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 8,
              }}>
                Equipment
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#A0A0A8',
              }}>
                {workout.equipment.join(', ')}
              </Text>
            </View>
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
              { key: 'instructions', label: 'Instructions' },
              { key: 'tips', label: 'Tips' },
              { key: 'variations', label: 'Variations' },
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

          {/* Tab Content */}
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            {renderTabContent()}
          </View>

          {/* Related Workouts */}
          {relatedWorkouts.length > 0 && (
            <View style={{ paddingHorizontal: 20, marginBottom: 40 }}>
              <Text style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#FFFFFF',
                marginBottom: 16,
              }}>
                Related Workouts
              </Text>
              
              {relatedWorkouts.slice(0, 3).map((relatedWorkout) => (
                <TouchableOpacity
                  key={relatedWorkout._id}
                  onPress={() => onViewRelated(relatedWorkout)}
                  style={{
                    backgroundColor: '#18181F',
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 12,
                    borderWidth: 1,
                    borderColor: '#333333',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{
                      width: 50,
                      height: 50,
                      borderRadius: 8,
                      backgroundColor: '#333333',
                      marginRight: 12,
                      overflow: 'hidden',
                    }}>
                      <Image
                        source={{ uri: relatedWorkout.imageUrl }}
                        style={{
                          width: '100%',
                          height: '100%',
                        }}
                        resizeMode="cover"
                      />
                    </View>
                    
                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 16,
                        fontWeight: '600',
                        color: '#FFFFFF',
                        marginBottom: 4,
                      }}>
                        {relatedWorkout.name}
                      </Text>
                      <Text style={{
                        fontSize: 12,
                        color: '#A0A0A8',
                      }}>
                        {relatedWorkout.exerciseType} • {relatedWorkout.difficulty}
                      </Text>
                    </View>
                    
                    <Text style={{
                      fontSize: 12,
                      color: '#D8FF3E',
                    }}>
                      View →
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
