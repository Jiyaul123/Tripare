import React from 'react';
import { Text, View } from 'react-native';

export default function EmptyView({ title = 'No results', subtitle = 'Try a different search.' }: { title?: string; subtitle?: string; }) {
  return (
    <View className="items-center justify-center p-8">
      <Text className="text-white text-base mb-1">{title}</Text>
      <Text className="text-gray-400 text-sm text-center">{subtitle}</Text>
    </View>
  );
}