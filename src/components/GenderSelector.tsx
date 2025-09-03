import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface GenderSelectorProps {
  selectedGender: 'male' | 'female' | 'other' | null;
  onSelect: (gender: 'male' | 'female' | 'other') => void;
}

export default function GenderSelector({ selectedGender, onSelect }: GenderSelectorProps) {
  const genders = [
    { value: 'male' as const, label: 'Male', icon: '♂' },
    { value: 'female' as const, label: 'Female', icon: '♀' },
    { value: 'other' as const, label: 'Other', icon: '⚧' },
  ];

  return (
    <View style={{ gap: 16 }}>
      {genders.map((gender) => (
        <TouchableOpacity
          key={gender.value}
          onPress={() => onSelect(gender.value)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: selectedGender === gender.value ? '#D8FF3E' : '#18181F',
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderRadius: 16,
            borderWidth: 2,
            borderColor: selectedGender === gender.value ? '#D8FF3E' : '#333333',
            shadowColor: selectedGender === gender.value ? '#D8FF3E' : 'transparent',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: selectedGender === gender.value ? 0.3 : 0,
            shadowRadius: selectedGender === gender.value ? 8 : 0,
            elevation: selectedGender === gender.value ? 4 : 0,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: selectedGender === gender.value ? '#0E0E12' : '#333333',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Text style={{
                fontSize: 24,
                color: selectedGender === gender.value ? '#D8FF3E' : '#FFFFFF',
              }}>
                {gender.icon}
              </Text>
            </View>
            <Text style={{
              fontSize: 18,
              fontWeight: '600',
              color: selectedGender === gender.value ? '#0E0E12' : '#FFFFFF',
            }}>
              {gender.label}
            </Text>
          </View>
          
          <View style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            borderWidth: 2,
            borderColor: selectedGender === gender.value ? '#0E0E12' : '#666666',
            backgroundColor: selectedGender === gender.value ? '#0E0E12' : 'transparent',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            {selectedGender === gender.value && (
              <View style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#D8FF3E',
              }} />
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}
