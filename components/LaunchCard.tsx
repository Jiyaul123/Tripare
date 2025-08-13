import { format } from 'date-fns';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { Launch } from '../lib/spacex';

export default function LaunchCard({ item }: { item: Launch }) {
  const patch = item.links?.patch?.small || item.links?.patch?.large;
  const date = format(new Date(item.date_utc), 'PPpp');
  const status = item.upcoming ? 'UPCOMING' : item.success === true ? 'SUCCESS' : item.success === false ? 'FAILURE' : '—';
  const statusColor = item.upcoming ? '#F5C518' : item.success ? '#2ECC71' : '#E74C3C';

  return (
    <Link href={{ pathname: '/launch/[id]', params: { id: item.id } }} asChild>
      <Pressable className="flex-row items-center gap-3 p-3 rounded-2xl mb-2" style={{ backgroundColor: '#121A23' }}>
        {patch ? (
          <Image source={{ uri: patch }} style={{ width: 56, height: 56, borderRadius: 12 }} resizeMode="cover" />
        ) : (
          <View style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: '#1A2430' }} />
        )}
        <View className="flex-1">
          <Text className="text-white text-base font-semibold" numberOfLines={1}>{item.name}</Text>
          <Text className="text-gray-400 text-xs" numberOfLines={1}>{date}</Text>
        </View>
        <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#0F1720', borderWidth: 1, borderColor: statusColor }}>
          <Text style={{ color: statusColor, fontSize: 12, fontWeight: '600' }}>{status}</Text>
        </View>
      </Pressable>
    </Link>
  );
}