import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Intro'>;

export default function IntroScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0E0E12' }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 20,
          justifyContent: 'space-between',
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Section */}
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Image
            source={require('../../../assets/images/movo1.webp')}
            resizeMode="cover"
            style={{
              width: 160,
              height: 160,
              borderRadius: 24,
              borderWidth: 2,
              borderColor: '#18181F',
            }}
          />
          <Text
            style={{
              color: '#D8FF3E',
              fontSize: 32,
              fontWeight: '900',
              marginTop: 16,
              letterSpacing: 0.5,
            }}
          >
            MOVO
          </Text>
          <Text style={{ color: '#A0A0A8', marginTop: 4 }}>
            Move a bit, Stay fit.
          </Text>
        </View>

        {/* Bottom Section */}
        <View style={{ marginBottom: 20, gap: 12 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800' }}>
            Build habits that last
          </Text>
          <Text style={{ color: '#A0A0A8' }}>
            Personalized workouts, effortless tracking, and a rewarding journey—all in one place.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Features')}
            style={{
              backgroundColor: '#D8FF3E',
              paddingVertical: 12,
              paddingHorizontal: 40,
              borderRadius: 8,
              alignItems: 'center',
              marginTop: 10,
            }}
          >
            <Text style={{ color: '#0E0E12', fontWeight: 'bold', fontSize: 16 }}>
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
