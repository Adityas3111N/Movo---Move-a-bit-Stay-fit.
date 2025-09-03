import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

interface WeightSelectorProps {
  selectedWeight: number | null;
  selectedUnit: 'kg' | 'lb';
  onWeightChange: (weight: number) => void;
  onUnitChange: (unit: 'kg' | 'lb') => void;
}

const { width: screenWidth } = Dimensions.get('window');

export default function WeightSelector({ 
  selectedWeight, 
  selectedUnit, 
  onWeightChange, 
  onUnitChange 
}: WeightSelectorProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Generate weight range based on unit
  const minWeight = selectedUnit === 'kg' ? 25 : 55; // 25kg = ~55lb
  const maxWeight = selectedUnit === 'kg' ? 300 : 660; // 300kg = ~660lb
  const weights = Array.from({ length: maxWeight - minWeight + 1 }, (_, i) => i + minWeight);
  
  const itemHeight = 50;
  const visibleItems = 5;

  useEffect(() => {
    if (selectedWeight) {
      const index = weights.indexOf(selectedWeight);
      if (index !== -1) {
        const offset = index * itemHeight - (visibleItems - 1) / 2 * itemHeight;
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: Math.max(0, offset), animated: true });
        }, 100);
      }
    }
  }, [selectedWeight, selectedUnit]);

  const isScrolling = useRef(false);

  const handleScroll = (event: any) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
    
    if (!isScrolling.current) {
      const index = Math.round(offset / itemHeight);
      const weight = weights[index];
      if (weight && weight !== selectedWeight) {
        onWeightChange(weight);
      }
    }
  };

  const handleScrollBeginDrag = () => {
    isScrolling.current = true;
  };

  const handleScrollEndDrag = (event: any) => {
    isScrolling.current = false;
    const offset = event.nativeEvent.contentOffset.y;
    const index = Math.round(offset / itemHeight);
    const targetOffset = index * itemHeight;
    
    // Snap to the nearest item
    scrollViewRef.current?.scrollTo({ y: targetOffset, animated: true });
    
    const weight = weights[index];
    if (weight && weight !== selectedWeight) {
      onWeightChange(weight);
    }
  };

  const handleMomentumScrollEnd = (event: any) => {
    isScrolling.current = false;
    const offset = event.nativeEvent.contentOffset.y;
    const index = Math.round(offset / itemHeight);
    const targetOffset = index * itemHeight;
    
    // Ensure we're exactly on an item
    if (Math.abs(offset - targetOffset) > 5) {
      scrollViewRef.current?.scrollTo({ y: targetOffset, animated: true });
    }
    
    const weight = weights[index];
    if (weight && weight !== selectedWeight) {
      onWeightChange(weight);
    }
  };

  return (
    <View style={{ alignItems: 'center' }}>
      {/* Unit Toggle */}
      <View style={{
        flexDirection: 'row',
        backgroundColor: '#18181F',
        borderRadius: 12,
        padding: 4,
        marginBottom: 30,
      }}>
        {(['kg', 'lb'] as const).map((unit) => (
          <TouchableOpacity
            key={unit}
            onPress={() => onUnitChange(unit)}
            style={{
              flex: 1,
              paddingVertical: 12,
              paddingHorizontal: 24,
              borderRadius: 8,
              backgroundColor: selectedUnit === unit ? '#D8FF3E' : 'transparent',
              alignItems: 'center',
            }}
          >
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: selectedUnit === unit ? '#0E0E12' : '#FFFFFF',
            }}>
              {unit.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Large Display */}
      <View style={{ 
        height: 100, 
        justifyContent: 'center', 
        alignItems: 'center',
        marginBottom: 20 
      }}>
        <Text style={{
          fontSize: 48,
          fontWeight: '900',
          color: '#FFFFFF',
          textAlign: 'center',
        }}>
          {selectedWeight || '--'}
        </Text>
        <Text style={{
          fontSize: 18,
          color: '#A0A0A8',
          marginTop: 4,
        }}>
          {selectedUnit}
        </Text>
        <View style={{
          width: 0,
          height: 0,
          borderLeftWidth: 8,
          borderRightWidth: 8,
          borderTopWidth: 12,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderTopColor: '#D8FF3E',
          marginTop: 8,
        }} />
      </View>

      {/* Scrollable Weight List */}
      <View style={{
        height: itemHeight * visibleItems,
        width: screenWidth - 48,
        backgroundColor: '#18181F',
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: '#333333',
      }}>
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          decelerationRate="fast"
          onScroll={handleScroll}
          onScrollBeginDrag={handleScrollBeginDrag}
          onScrollEndDrag={handleScrollEndDrag}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingVertical: itemHeight * 2,
          }}
        >
          {weights.map((weight, index) => {
            const isSelected = weight === selectedWeight;
            const distance = Math.abs((scrollOffset + itemHeight * 2) / itemHeight - index);
            const opacity = Math.max(0.3, 1 - distance * 0.3);
            const scale = Math.max(0.8, 1 - distance * 0.1);
            
            return (
              <View
                key={weight}
                style={{
                  height: itemHeight,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: isSelected ? '#D8FF3E' : 'transparent',
                  marginHorizontal: 16,
                  borderRadius: 12,
                  opacity,
                  transform: [{ scale }],
                }}
              >
                <Text style={{
                  fontSize: 18,
                  fontWeight: '600',
                  color: isSelected ? '#0E0E12' : '#FFFFFF',
                }}>
                  {weight}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}
