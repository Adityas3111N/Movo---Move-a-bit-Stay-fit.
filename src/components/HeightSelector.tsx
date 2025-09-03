import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';

interface HeightSelectorProps {
  selectedHeight: number | null;
  onSelect: (height: number) => void;
}

const { width: screenWidth } = Dimensions.get('window');

export default function HeightSelector({ selectedHeight, onSelect }: HeightSelectorProps) {
  const [scrollOffset, setScrollOffset] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Generate height range in cm (120cm to 230cm)
  const heights = Array.from({ length: 111 }, (_, i) => i + 120);
  const itemHeight = 50;
  const visibleItems = 5;

  useEffect(() => {
    if (selectedHeight) {
      const index = heights.indexOf(selectedHeight);
      if (index !== -1) {
        const offset = index * itemHeight - (visibleItems - 1) / 2 * itemHeight;
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: Math.max(0, offset), animated: true });
        }, 100);
      }
    }
  }, [selectedHeight]);

  const isScrolling = useRef(false);

  const handleScroll = (event: any) => {
    const offset = event.nativeEvent.contentOffset.y;
    setScrollOffset(offset);
    
    if (!isScrolling.current) {
      const index = Math.round(offset / itemHeight);
      const height = heights[index];
      if (height && height !== selectedHeight) {
        onSelect(height);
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
    
    const height = heights[index];
    if (height && height !== selectedHeight) {
      onSelect(height);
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
    
    const height = heights[index];
    if (height && height !== selectedHeight) {
      onSelect(height);
    }
  };

  const formatHeight = (cm: number) => {
    const feet = Math.floor(cm / 30.48);
    const inches = Math.round((cm % 30.48) / 2.54);
    return `${feet}'${inches}"`;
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
          {selectedHeight || '--'}
        </Text>
        <Text style={{
          fontSize: 18,
          color: '#A0A0A8',
          marginTop: 4,
        }}>
          cm
        </Text>
        {selectedHeight && (
          <Text style={{
            fontSize: 16,
            color: '#666666',
            marginTop: 4,
          }}>
            {formatHeight(selectedHeight)}
          </Text>
        )}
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

      {/* Scrollable Height List */}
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
          {heights.map((height, index) => {
            const isSelected = height === selectedHeight;
            const distance = Math.abs((scrollOffset + itemHeight * 2) / itemHeight - index);
            const opacity = Math.max(0.3, 1 - distance * 0.3);
            const scale = Math.max(0.8, 1 - distance * 0.1);
            
            return (
              <View
                key={height}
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
                  {height}
                </Text>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}
