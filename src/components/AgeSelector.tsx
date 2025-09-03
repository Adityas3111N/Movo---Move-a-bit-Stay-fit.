import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';

interface AgeSelectorProps {
  selectedAge: number | null;
  onSelect: (age: number) => void;
}

const { width: screenWidth } = Dimensions.get('window');

export default function AgeSelector({ selectedAge, onSelect }: AgeSelectorProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const isScrolling = useRef(false);
  
  const ages = Array.from({ length: 68 }, (_, i) => i + 13); // 13 to 80
  const itemHeight = 60;
  const visibleItems = 5;

  useEffect(() => {
    if (selectedAge) {
      const index = ages.indexOf(selectedAge);
      if (index !== -1) {
        const offset = index * itemHeight;
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: offset, animated: true });
        }, 100);
      }
    }
  }, [selectedAge]);

  const handleScroll = (event: any) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
    
    if (!isScrolling.current) {
      const index = Math.round(offset / itemHeight);
      const age = ages[index];
      if (age && age !== selectedAge) {
        onSelect(age);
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
    
    const age = ages[index];
    if (age && age !== selectedAge) {
      onSelect(age);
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
    
    const age = ages[index];
    if (age && age !== selectedAge) {
      onSelect(age);
    }
  };

  return (
    <View style={{ alignItems: 'center' }}>
      {/* Large Display */}
      <View style={{ 
        height: 120, 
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
          {selectedAge || '--'}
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

      {/* Scrollable Age List */}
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
          {ages.map((age, index) => {
            const isSelected = age === selectedAge;
            const distance = Math.abs((scrollOffset + itemHeight * 2) / itemHeight - index);
            const opacity = Math.max(0.3, 1 - distance * 0.3);
            const scale = Math.max(0.8, 1 - distance * 0.1);
            
            return (
              <View
                key={age}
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
                  fontSize: 20,
                  fontWeight: '600',
                  color: isSelected ? '#0E0E12' : '#FFFFFF',
                }}>
                  {age}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}
