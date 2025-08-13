import React from 'react';
import { Pressable, Text, View } from 'react-native';

export default function ErrorView({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <View className="items-center justify-center p-6">
      <Text className="text-red-400 text-sm mb-3">{message || 'Something went wrong.'}</Text>
      {onRetry && (
        <Pressable onPress={onRetry} style={{ backgroundColor: '#1F2A37', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }}>
          <Text className="text-white">Retry</Text>
        </Pressable>
      )}
    </View>
  );
}