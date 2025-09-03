import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LaunchScreen from '../screens/LaunchScreen';
import IntroScreen from '../screens/Onboarding/IntroScreen';
import FeaturesScreen from '../screens/Onboarding/FeaturesScreen';
import PhoneOtpScreen from '../screens/Auth/PhoneOtpScreen';
import PersonalInfoScreen from '../screens/Setup/PersonalInfoScreen';
import GoalSelectionScreen from '../screens/Setup/GoalSelectionScreen';
import WorkoutSelectScreen from '../screens/Setup/WorkoutSelectScreen';
import DietPreferenceScreen from '../screens/Setup/DietPreferenceScreen';
import CongratulationsScreen from '../screens/Setup/CongratulationsScreen';
import PlanGenerationScreen from '../screens/Setup/PlanGenerationScreen';
import HomeScreen from '../screens/Home/HomeScreen';

export type RootStackParamList = {
  Launch: undefined;
  Intro: undefined;
  Features: undefined;
  Auth: undefined;
  PersonalInfo: undefined;
  Goal: undefined;
  WorkoutSelect: undefined;
  Diet: undefined;
  Congratulations: undefined;
  PlanGeneration: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Launch">
        <Stack.Screen name="Launch" component={LaunchScreen} />
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="Features" component={FeaturesScreen} />
        <Stack.Screen name="Auth" component={PhoneOtpScreen} />
        <Stack.Screen name="PersonalInfo" component={PersonalInfoScreen} />
        <Stack.Screen name="Goal" component={GoalSelectionScreen} />
        <Stack.Screen name="WorkoutSelect" component={WorkoutSelectScreen} />
        <Stack.Screen name="Diet" component={DietPreferenceScreen} />
        <Stack.Screen name="Congratulations" component={CongratulationsScreen} />
        <Stack.Screen name="PlanGeneration" component={PlanGenerationScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
