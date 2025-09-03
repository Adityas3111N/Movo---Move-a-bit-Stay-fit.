import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions,
  Image,
  Animated,
  StatusBar,
  Alert
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppDispatch } from '../../store/hooks';
import { setPersonal } from '../../store/features/profileSlice';
import StepProgressBar from '../../components/StepProgressBar';
import GenderSelector from '../../components/GenderSelector';
import AgeSelector from '../../components/AgeSelector';
import WeightSelector from '../../components/WeightSelector';
import HeightSelector from '../../components/HeightSelector';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'PersonalInfo'>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface PersonalInfo {
  name: string;
  gender: 'male' | 'female' | 'other' | null;
  age: number | null;
  weight: number | null;
  weightUnit: 'kg' | 'lb';
  height: number | null;
}

const stepTitles = ['Gender', 'Age', 'Weight', 'Height', 'Name'];

export default function PersonalInfoScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [currentStep, setCurrentStep] = useState(0);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: '',
    gender: null,
    age: null,
    weight: null,
    weightUnit: 'kg',
    height: null,
  });
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const animateStepChange = (direction: 'next' | 'prev') => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: direction === 'next' ? -50 : 50,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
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
  };

  const handleNext = () => {
    if (currentStep < stepTitles.length - 1) {
      animateStepChange('next');
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      animateStepChange('prev');
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Validate all fields
    if (!personalInfo.name.trim()) {
      Alert.alert('Missing Information', 'Please enter your name');
      setCurrentStep(4); // Go to name step
      return;
    }
    if (!personalInfo.gender) {
      Alert.alert('Missing Information', 'Please select your gender');
      setCurrentStep(0);
      return;
    }
    if (!personalInfo.age) {
      Alert.alert('Missing Information', 'Please select your age');
      setCurrentStep(1);
      return;
    }
    if (!personalInfo.weight) {
      Alert.alert('Missing Information', 'Please select your weight');
      setCurrentStep(2);
      return;
    }
    if (!personalInfo.height) {
      Alert.alert('Missing Information', 'Please select your height');
      setCurrentStep(3);
      return;
    }

    // Convert weight to kg if needed
    const weightKg = personalInfo.weightUnit === 'lb' 
      ? personalInfo.weight * 0.453592 
      : personalInfo.weight;

    const profileData = {
      name: personalInfo.name.trim(),
      age: personalInfo.age,
      gender: personalInfo.gender,
      weightKg: Math.round(weightKg * 10) / 10, // Round to 1 decimal
      heightCm: personalInfo.height,
    };

    dispatch(setPersonal(profileData));
    navigation.navigate('Goal');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return personalInfo.gender !== null;
      case 1: return personalInfo.age !== null;
      case 2: return personalInfo.weight !== null;
      case 3: return personalInfo.height !== null;
      case 4: return personalInfo.name.trim().length >= 2;
      default: return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <GenderSelector
            selectedGender={personalInfo.gender}
            onSelect={(gender) => setPersonalInfo(prev => ({ ...prev, gender }))}
          />
        );
      case 1:
        return (
          <AgeSelector
            selectedAge={personalInfo.age}
            onSelect={(age) => setPersonalInfo(prev => ({ ...prev, age }))}
          />
        );
      case 2:
        return (
          <WeightSelector
            selectedWeight={personalInfo.weight}
            selectedUnit={personalInfo.weightUnit}
            onWeightChange={(weight) => setPersonalInfo(prev => ({ ...prev, weight }))}
            onUnitChange={(weightUnit) => setPersonalInfo(prev => ({ ...prev, weightUnit }))}
          />
        );
      case 3:
        return (
          <HeightSelector
            selectedHeight={personalInfo.height}
            onSelect={(height) => setPersonalInfo(prev => ({ ...prev, height }))}
          />
        );
      case 4:
        return (
          <View style={{ marginTop: 20 }}>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 16,
              fontWeight: '600',
              marginBottom: 12,
            }}>
              Full Name
            </Text>
            <TextInput
              placeholder="Enter your full name"
              placeholderTextColor="#666666"
              value={personalInfo.name}
              onChangeText={(name) => setPersonalInfo(prev => ({ ...prev, name }))}
              style={{
                backgroundColor: '#18181F',
                borderWidth: 2,
                borderColor: personalInfo.name ? '#D8FF3E' : '#333333',
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 16,
                fontSize: 16,
                color: '#FFFFFF',
                shadowColor: personalInfo.name ? '#D8FF3E' : 'transparent',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: personalInfo.name ? 0.2 : 0,
                shadowRadius: personalInfo.name ? 8 : 0,
                elevation: personalInfo.name ? 4 : 0,
              }}
            />
          </View>
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 0: return "What's Your Gender?";
      case 1: return "How Old Are You?";
      case 2: return "What's Your Weight?";
      case 3: return "What's Your Height?";
      case 4: return "What's Your Name?";
      default: return "";
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 0: return "This helps us personalize your fitness journey and provide accurate recommendations.";
      case 1: return "Your age helps us calculate appropriate workout intensity and nutritional needs.";
      case 2: return "We'll use this to calculate your BMI and create personalized meal plans.";
      case 3: return "Height is essential for accurate BMI calculation and workout customization.";
      case 4: return "We'd love to know what to call you! This makes your experience more personal.";
      default: return "";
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

        <View style={{ flex: 1, paddingHorizontal: 24 }}>
          {/* Header */}
          <View style={{ 
            alignItems: 'center', 
            paddingTop: 20, 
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
          </View>

          {/* Progress Bar */}
          <StepProgressBar
            currentStep={currentStep}
            totalSteps={stepTitles.length}
            stepTitles={stepTitles}
          />

          {/* Step Content */}
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              }}
            >
              {/* Step Title */}
              <Text style={{
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: '800',
                textAlign: 'center',
                marginBottom: 12,
                letterSpacing: 0.5,
              }}>
                {getStepTitle()}
              </Text>
              
              {/* Step Description */}
              <Text style={{
                color: '#A0A0A8',
                fontSize: 16,
                textAlign: 'center',
                lineHeight: 24,
                marginBottom: 40,
                paddingHorizontal: 20,
              }}>
                {getStepDescription()}
              </Text>

              {/* Step Content */}
              {renderStepContent()}
            </Animated.View>
          </View>

          {/* Navigation Buttons */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            paddingBottom: 40,
            gap: 16
          }}>
            <TouchableOpacity
              onPress={handlePrev}
              disabled={currentStep === 0}
              style={{
                flex: 1,
                paddingVertical: 18,
                paddingHorizontal: 24,
                borderRadius: 28,
                alignItems: 'center',
                backgroundColor: currentStep === 0 ? '#333333' : '#18181F',
                borderWidth: 2,
                borderColor: currentStep === 0 ? '#333333' : '#D8FF3E',
                shadowColor: currentStep === 0 ? 'transparent' : '#D8FF3E',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: currentStep === 0 ? 0 : 0.2,
                shadowRadius: currentStep === 0 ? 0 : 6,
                elevation: currentStep === 0 ? 0 : 4,
              }}
            >
              <Text style={{
                color: currentStep === 0 ? '#666666' : '#D8FF3E',
                fontWeight: '700',
                fontSize: 16,
                letterSpacing: 0.5,
              }}>
                ← Back
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleNext}
              disabled={!isStepValid()}
              style={{
                flex: 2,
                paddingVertical: 18,
                paddingHorizontal: 32,
                borderRadius: 28,
                alignItems: 'center',
                backgroundColor: isStepValid() ? '#D8FF3E' : '#333333',
                borderWidth: 2,
                borderColor: isStepValid() ? '#D8FF3E' : '#333333',
                shadowColor: isStepValid() ? '#D8FF3E' : 'transparent',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: isStepValid() ? 0.4 : 0,
                shadowRadius: isStepValid() ? 12 : 0,
                elevation: isStepValid() ? 8 : 0,
              }}
            >
              <Text style={{
                color: isStepValid() ? '#0E0E12' : '#666666',
                fontWeight: '700',
                fontSize: 16,
                letterSpacing: 0.5,
              }}>
                {currentStep === stepTitles.length - 1 ? 'Complete Setup →' : 'Next →'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}