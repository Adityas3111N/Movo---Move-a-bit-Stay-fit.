import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { Workout } from '../types/workout';

export default function WorkoutCard({
  data, selected, onToggle,
}: { data: Workout; selected: boolean; onToggle: (w: Workout) => void }) {
  return (
    <TouchableOpacity onPress={() => onToggle(data)} style={{
      backgroundColor: selected ? colors.primary : colors.card,
      padding: spacing(2),
      borderRadius: radius.md,
      marginBottom: spacing(1),
    }}>
      <Text style={{ color: selected ? '#000' : colors.text, fontWeight: '700' }}>{data.name}</Text>
      {!!data.bodyParts?.length && (
        <View><Text style={{ color: selected ? '#111' : colors.subtext, marginTop: 4 }}>
          {data.bodyParts.join(' • ')}
        </Text></View>
      )}
    </TouchableOpacity>
  );
}
