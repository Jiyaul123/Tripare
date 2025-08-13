import React from 'react';
import { Pressable, Text, View } from 'react-native';

export default function SegmentedTabs({
  value,
  onChange,
  options
}: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#0F1620', borderRadius: 12, padding: 4, marginHorizontal: 12 }}>
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <Pressable key={opt.value} onPress={() => onChange(opt.value)} style={{ flex: 1, paddingVertical: 8, borderRadius: 8, backgroundColor: active ? '#182330' : 'transparent' }}>
            <Text style={{ textAlign: 'center', color: active ? 'white' : '#AAB3BF', fontWeight: '600' }}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}