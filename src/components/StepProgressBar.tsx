import React from 'react';
import { View, Text, Animated } from 'react-native';

interface StepProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepTitles: string[];
}

export default function StepProgressBar({ currentStep, totalSteps, stepTitles }: StepProgressBarProps) {
  const progress = currentStep / totalSteps;

  return (
    <View style={{ marginBottom: 24 }}>
      {/* Step Indicator */}
      <View style={{ 
        flexDirection: 'row', 
        justifyContent: 'center', 
        alignItems: 'center',
        marginBottom: 16,
        gap: 8
      }}>
        {stepTitles.map((title, index) => (
          <View key={index} style={{ alignItems: 'center', flex: 1 }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: index <= currentStep ? '#D8FF3E' : '#333333',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 8,
              shadowColor: index <= currentStep ? '#D8FF3E' : 'transparent',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: index <= currentStep ? 0.8 : 0,
              shadowRadius: index <= currentStep ? 8 : 0,
              elevation: index <= currentStep ? 8 : 0,
            }}>
              <Text style={{
                color: index <= currentStep ? '#0E0E12' : '#666666',
                fontSize: 14,
                fontWeight: 'bold',
              }}>
                {index + 1}
              </Text>
            </View>
            <Text style={{
              color: index <= currentStep ? '#D8FF3E' : '#666666',
              fontSize: 10,
              fontWeight: '600',
              textAlign: 'center',
            }}>
              {title}
            </Text>
          </View>
        ))}
      </View>

      {/* Progress Bar */}
      <View style={{
        height: 4,
        backgroundColor: '#333333',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <Animated.View style={{
          height: '100%',
          backgroundColor: '#D8FF3E',
          borderRadius: 2,
          width: `${progress * 100}%`,
        }} />
      </View>

      {/* Progress Text */}
      <Text style={{
        color: '#A0A0A8',
        fontSize: 12,
        textAlign: 'center',
        marginTop: 8,
      }}>
        Step {currentStep + 1} of {totalSteps} • {stepTitles[currentStep]}
      </Text>
    </View>
  );
}
