import React, { useMemo, useState } from 'react';
import { FlatList, RefreshControl, TextInput, View } from 'react-native';
import EmptyView from '../components/EmptyView';
import ErrorView from '../components/ErrorView';
import LaunchCard from '../components/LaunchCard';
import LoadingFooter from '../components/LoadingFooter';
import { useLaunches } from '../hooks/useLaunches';

export default function IndexScreen() {
  const [query, setQuery] = useState('');
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, isRefetching, isError, error, isLoading } = useLaunches(query);

  const items = useMemo(() => data?.pages.flatMap(p => p.docs) ?? [], [data]);

  return (
    <View className="flex-1">
      <View style={{ padding: 12 }}>
        <TextInput
          placeholder="Search mission name"
          placeholderTextColor="#8A94A6"
          value={query}
          onChangeText={setQuery}
          style={{ backgroundColor: '#101720', color: 'white', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 }}
        />
      </View>

      {isError ? (
        <ErrorView message={error?.message} onRetry={refetch} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <LaunchCard item={item} />}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 16 }}
          onEndReached={() => hasNextPage && fetchNextPage()}
          onEndReachedThreshold={0.5}
          ListFooterComponent={isFetchingNextPage ? <LoadingFooter /> : null}
          ListEmptyComponent={!isLoading ? <EmptyView title="No launches" subtitle="Try a different search or pull to refresh." /> : null}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#fff" />}
        />
      )}
    </View>
  );
}