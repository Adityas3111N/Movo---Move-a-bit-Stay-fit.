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

interface DietDetailModalProps {
  visible: boolean;
  diet: Diet | null;
  relatedDiets: Diet[];
  isSelected: boolean;
  onClose: () => void;
  onSelect: (diet: Diet) => void;
  onViewRelated: (diet: Diet) => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function DietDetailModal({ 
  visible, 
  diet, 
  relatedDiets, 
  isSelected, 
  onClose, 
  onSelect, 
  onViewRelated 
}: DietDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'instructions' | 'ingredients' | 'nutrition'>('instructions');

  if (!diet) return null;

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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'instructions':
        return (
          <View>
            {diet.instructions.map((instruction, index) => (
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
      
      case 'ingredients':
        return (
          <View>
            {diet.ingredients.map((ingredient, index) => (
              <View key={index} style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: '#18181F',
                borderRadius: 8,
              }}>
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 14,
                    fontWeight: '600',
                    color: '#FFFFFF',
                    marginBottom: 2,
                  }}>
                    {ingredient.name}
                  </Text>
                  <Text style={{
                    fontSize: 12,
                    color: '#A0A0A8',
                  }}>
                    {ingredient.amount} {ingredient.unit}
                  </Text>
                </View>
                <Text style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: '#D8FF3E',
                }}>
                  {ingredient.calories} cal
                </Text>
              </View>
            ))}
          </View>
        );
      
      case 'nutrition':
        return (
          <View>
            {/* Macronutrients */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 12,
              }}>
                Macronutrients
              </Text>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Calories</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.calories}</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Protein</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#4ECDC4' }}>{diet.nutrition.protein}g</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Carbs</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFD93D' }}>{diet.nutrition.carbs}g</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Fat</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FF6B6B' }}>{diet.nutrition.fat}g</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Fiber</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#A8E6CF' }}>{diet.nutrition.fiber}g</Text>
              </View>
            </View>

            {/* Vitamins */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 12,
              }}>
                Vitamins
              </Text>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Vitamin A</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.vitamins.vitaminA}μg</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Vitamin C</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.vitamins.vitaminC}mg</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Vitamin D</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.vitamins.vitaminD}μg</Text>
              </View>
            </View>

            {/* Minerals */}
            <View>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 12,
              }}>
                Minerals
              </Text>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Calcium</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.minerals.calcium}mg</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Iron</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.minerals.iron}mg</Text>
              </View>
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <Text style={{ fontSize: 14, color: '#A0A0A8' }}>Magnesium</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>{diet.nutrition.minerals.magnesium}mg</Text>
              </View>
            </View>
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
            Meal Details
          </Text>
          
          <TouchableOpacity
            onPress={() => onSelect(diet)}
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
          {/* Meal Image */}
          <View style={{
            height: 200,
            margin: 20,
            borderRadius: 16,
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

          {/* Meal Info */}
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Text style={{
              fontSize: 24,
              fontWeight: '800',
              color: '#FFFFFF',
              marginBottom: 8,
            }}>
              {diet.name}
            </Text>
            
            <Text style={{
              fontSize: 16,
              color: '#A0A0A8',
              lineHeight: 24,
              marginBottom: 16,
            }}>
              {diet.description}
            </Text>

            {/* Tags */}
            <View style={{ 
              flexDirection: 'row', 
              flexWrap: 'wrap', 
              gap: 8, 
              marginBottom: 20 
            }}>
              <View style={{
                backgroundColor: getCategoryColor(diet.category),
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
                  {diet.category}
                </Text>
              </View>
              
              <View style={{
                backgroundColor: getCuisineColor(diet.cuisine),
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
                  {diet.cuisine}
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
                  {diet.nutrition.calories} cal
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
                  {getTotalTime()} min
                </Text>
              </View>
            </View>

            {/* Tags */}
            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#FFFFFF',
                marginBottom: 8,
              }}>
                Tags
              </Text>
              <View style={{ 
                flexDirection: 'row', 
                flexWrap: 'wrap', 
                gap: 8 
              }}>
                {diet.tags.map((tag, index) => (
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
                      {tag}
                    </Text>
                  </View>
                ))}
              </View>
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
              { key: 'ingredients', label: 'Ingredients' },
              { key: 'nutrition', label: 'Nutrition' },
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

          {/* Related Meals */}
          {relatedDiets.length > 0 && (
            <View style={{ paddingHorizontal: 20, marginBottom: 40 }}>
              <Text style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#FFFFFF',
                marginBottom: 16,
              }}>
                Related Meals
              </Text>
              
              {relatedDiets.slice(0, 3).map((relatedDiet) => (
                <TouchableOpacity
                  key={relatedDiet._id}
                  onPress={() => onViewRelated(relatedDiet)}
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
                        source={{ uri: relatedDiet.imageUrl }}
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
                        {relatedDiet.name}
                      </Text>
                      <Text style={{
                        fontSize: 12,
                        color: '#A0A0A8',
                      }}>
                        {relatedDiet.category} • {relatedDiet.cuisine}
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
