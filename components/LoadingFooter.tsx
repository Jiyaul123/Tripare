import React from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function LoadingFooter() {
  return (
    <View className="py-4">
      <ActivityIndicator />
    </View>
  );
}