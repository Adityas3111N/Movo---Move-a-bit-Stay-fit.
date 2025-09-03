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
import DietCard from '../../components/DietCard';
import DietDetailModal from '../../components/DietDetailModal';
import mockDiet from '../../data/mockDiet.json';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Diet'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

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

export default function DietPreferenceScreen({ navigation }: Props) {
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  const [selectedDiet, setSelectedDiet] = useState<Diet | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const diets: Diet[] = mockDiet;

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

  const handleDietSelect = (diet: Diet) => {
    setSelectedDiets(prev => {
      if (prev.includes(diet._id)) {
        return prev.filter(id => id !== diet._id);
      } else {
        if (prev.length >= 15) {
          Alert.alert('Limit Reached', 'You can select maximum 15 meals');
          return prev;
        }
        return [...prev, diet._id];
      }
    });
  };

  const handleViewDetails = (diet: Diet) => {
    setSelectedDiet(diet);
    setModalVisible(true);
  };

  const handleViewRelated = (diet: Diet) => {
    setSelectedDiet(diet);
    // Modal will show the new diet details
  };

  const handleContinue = () => {
    if (selectedDiets.length < 5) {
      Alert.alert('Minimum Required', 'Please select at least 5 meals to continue');
      return;
    }
    // TODO: Save selected diets to Redux/store
    navigation.navigate('Congratulations');
  };

  const getRelatedDiets = (diet: Diet): Diet[] => {
    return diets.filter(d => 
      (d.category === diet.category || d.cuisine === diet.cuisine) && 
      d._id !== diet._id
    ).slice(0, 3);
  };

  const isDietSelected = (dietId: string) => {
    return selectedDiets.includes(dietId);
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
              Choose Your Meals
            </Text>
            <Text style={{
              color: '#A0A0A8',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
            }}>
              Select at least 5 meals that you enjoy. You can choose up to 15.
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
                Selected: {selectedDiets.length}/15
              </Text>
              <Text style={{
                color: selectedDiets.length >= 5 ? '#D8FF3E' : '#FF6B6B',
                fontSize: 14,
                fontWeight: '600',
              }}>
                {selectedDiets.length >= 5 ? 'Ready to Continue' : `Need ${5 - selectedDiets.length} more`}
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
                width: `${(selectedDiets.length / 15) * 100}%`,
              }} />
            </View>
          </View>

          {/* Diet List */}
          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          >
            {diets.map((diet) => (
              <DietCard
                key={diet._id}
                diet={diet}
                isSelected={isDietSelected(diet._id)}
                onSelect={handleDietSelect}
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
              disabled={selectedDiets.length < 5}
              style={{
                backgroundColor: selectedDiets.length >= 5 ? '#D8FF3E' : '#333333',
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 20,
                alignItems: 'center',
                shadowColor: selectedDiets.length >= 5 ? '#D8FF3E' : 'transparent',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: selectedDiets.length >= 5 ? 0.3 : 0,
                shadowRadius: selectedDiets.length >= 5 ? 8 : 0,
                elevation: selectedDiets.length >= 5 ? 4 : 0,
              }}
            >
              <Text style={{
                color: selectedDiets.length >= 5 ? '#0E0E12' : '#666666',
                fontWeight: '600',
                fontSize: 14,
                letterSpacing: 0.3,
              }}>
                Generate Plan →
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Diet Detail Modal */}
        <DietDetailModal
          visible={modalVisible}
          diet={selectedDiet}
          relatedDiets={selectedDiet ? getRelatedDiets(selectedDiet) : []}
          isSelected={selectedDiet ? isDietSelected(selectedDiet._id) : false}
          onClose={() => setModalVisible(false)}
          onSelect={handleDietSelect}
          onViewRelated={handleViewRelated}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}


