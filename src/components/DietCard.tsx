import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface Diet {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  cuisine: string;
  preparationTime: number;
  cookingTime: number;
  servings: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
    vitamins: {
      vitaminA: number;
      vitaminC: number;
      vitaminD: number;
      vitaminE: number;
      vitaminK: number;
    };
    minerals: {
      calcium: number;
      iron: number;
      magnesium: number;
      zinc: number;
    };
  };
  ingredients: Array<{
    name: string;
    amount: number;
    unit: string;
    calories: number;
  }>;
  instructions: string[];
  tags: string[];
  isActive: boolean;
  popularity: number;
  createdAt: string;
  updatedAt: string;
}

interface DietCardProps {
  diet: Diet;
  isSelected: boolean;
  onSelect: (diet: Diet) => void;
  onViewDetails: (diet: Diet) => void;
}

export default function DietCard({ diet, isSelected, onViewDetails, onSelect }: DietCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'breakfast': return '#FFD93D';
      case 'lunch': return '#4ECDC4';
      case 'dinner': return '#FF6B6B';
      case 'snack': return '#A8E6CF';
      default: return '#A0A0A8';
    }
  };

  const getCuisineColor = (cuisine: string) => {
    switch (cuisine) {
      case 'mediterranean': return '#FF6B6B';
      case 'american': return '#4ECDC4';
      case 'asian': return '#A8E6CF';
      case 'italian': return '#FFD93D';
      case 'mexican': return '#FF8C42';
      case 'chinese': return '#FF6B6B';
      default: return '#A0A0A8';
    }
  };

  const getTotalTime = () => {
    return diet.preparationTime + diet.cookingTime;
  };

  return (
    <TouchableOpacity
      onPress={() => onSelect(diet)}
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
            source={{ uri: diet.imageUrl }}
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
            {diet.name}
          </Text>
          
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 4 }}>
            <View style={{
              backgroundColor: getCategoryColor(diet.category),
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
                {diet.category}
              </Text>
            </View>
            
            <View style={{
              backgroundColor: getCuisineColor(diet.cuisine),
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
                {diet.cuisine}
              </Text>
            </View>
          </View>
          
          <Text style={{
            fontSize: 12,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            {diet.nutrition.calories} cal • {getTotalTime()} min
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
        {diet.description}
      </Text>

      {/* Nutrition Info */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'space-between',
        marginBottom: 12 
      }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: isSelected ? '#0E0E12' : '#FFFFFF',
          }}>
            {diet.nutrition.protein}g
          </Text>
          <Text style={{
            fontSize: 10,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            Protein
          </Text>
        </View>
        
        <View style={{ alignItems: 'center' }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: isSelected ? '#0E0E12' : '#FFFFFF',
          }}>
            {diet.nutrition.carbs}g
          </Text>
          <Text style={{
            fontSize: 10,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            Carbs
          </Text>
        </View>
        
        <View style={{ alignItems: 'center' }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: isSelected ? '#0E0E12' : '#FFFFFF',
          }}>
            {diet.nutrition.fat}g
          </Text>
          <Text style={{
            fontSize: 10,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            Fat
          </Text>
        </View>
        
        <View style={{ alignItems: 'center' }}>
          <Text style={{
            fontSize: 12,
            fontWeight: '600',
            color: isSelected ? '#0E0E12' : '#FFFFFF',
          }}>
            {diet.nutrition.fiber}g
          </Text>
          <Text style={{
            fontSize: 10,
            color: isSelected ? '#0E0E12' : '#A0A0A8',
          }}>
            Fiber
          </Text>
        </View>
      </View>

      {/* Tags */}
      <View style={{ 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 6, 
        marginBottom: 12 
      }}>
        {diet.tags.slice(0, 3).map((tag, index) => (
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
              {tag}
            </Text>
          </View>
        ))}
        {diet.tags.length > 3 && (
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
              +{diet.tags.length - 3}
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
          onPress={() => onViewDetails(diet)}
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
          {diet.servings} serving{diet.servings > 1 ? 's' : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
