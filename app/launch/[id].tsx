import { format } from 'date-fns';
import * as Location from 'expo-location';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import SegmentedTabs from '../../components/SegmentedTabs';
import { fetchLaunchById, fetchLaunchpad, Launch, Launchpad } from '../../lib/spacex';
import { formatDistance, haversineMeters } from '../../utils/distance';
import { openNativeMaps } from '../../utils/maps';

export default function LaunchDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [launch, setLaunch] = useState<Launch | null>(null);
  const [pad, setPad] = useState<Launchpad | null>(null);
  const [tab, setTab] = useState<'info' | 'map'>('map'); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [userLoc, setUserLoc] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const l = await fetchLaunchById(id);
        if (!mounted) return;
        setLaunch(l);
        const p = await fetchLaunchpad(l.launchpad);
        if (!mounted) return;
        setPad({
          id: p.id,
          name: p.name,
          locality: p.locality,
          region: p.region,
          latitude: (p as any).latitude ?? (p as any).lat ?? p["latitude"],
          longitude: (p as any).longitude ?? (p as any).lng ?? p["longitude"],
          details: p.details,
          launches: p.launches
        } as Launchpad);
      } catch (e: any) {
        setError(e?.message || 'Failed to load launch');
      } finally {
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        const loc = await Location.getCurrentPositionAsync({});
        setUserLoc({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      } catch (e) {
        console.log(e)
      }
    })();
  }, []);

  const distanceM = useMemo(() => {
    if (!userLoc || !pad) return undefined;
    return haversineMeters(userLoc, { latitude: pad.latitude, longitude: pad.longitude });
  }, [userLoc, pad]);

  if (loading) return <View className="flex-1 items-center justify-center"><ActivityIndicator /></View>;
  if (error || !launch) return <View className="p-6"><Text className="text-red-400">{error || 'Not found'}</Text></View>;

  const patch = launch.links?.patch?.large || launch.links?.patch?.small || "https://images2.imgbox.com/94/f2/NN6Ph45r_o.png";
  const date = format(new Date(launch.date_utc), 'PPpp');
  const subtitle = pad ? `${pad.name} · ${pad.locality}, ${pad.region}` : 'Loading pad…';

  return (
    <View className="flex-1">
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={{ flex: 1 }}>
        <View style={{ padding: 16, gap: 8 }}>
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
            {patch ? <Image source={{ uri: patch }} style={{ width: 64, height: 64, borderRadius: 14 }} /> : <View style={{ width: 64, height: 64, borderRadius: 14, backgroundColor: '#1A2430' }} />}
            <View style={{ flex: 1 }}>
              <Text className="text-white text-lg font-semibold">{launch.name}</Text>
              <Text className="text-gray-400 text-xs">{date}</Text>
              <Text className="text-gray-300 text-xs" numberOfLines={1}>{subtitle}</Text>
            </View>
          </View>
        </View>

        <SegmentedTabs value={tab} onChange={(v) => setTab(v as any)} options={[{ value: 'map', label: 'Map' }, { value: 'info', label: 'Info' }]} />

        {tab === 'map' ? (
          <View style={{ height: 550, marginTop: 12, borderRadius: 16, overflow: 'hidden', marginHorizontal: 12 }}>
            {pad ? (
              <MapView
                provider={PROVIDER_GOOGLE}
                style={{ flex: 1 }}
                initialRegion={{
                  latitude: pad.latitude,
                  longitude: pad.longitude,
                  latitudeDelta: 0.2,
                  longitudeDelta: 0.2
                }}
              >
                <Marker coordinate={{ latitude: pad.latitude, longitude: pad.longitude }} title={pad.name} description={`${pad.locality}, ${pad.region}`} />
                {userLoc && (
                  <>
                    <Marker coordinate={userLoc} title="You" description="Current location" />
                    <Polyline coordinates={[userLoc, { latitude: pad.latitude, longitude: pad.longitude }]} strokeWidth={3} />
                  </>
                )}
              </MapView>
            ) : (
              <View className="flex-1 items-center justify-center"><ActivityIndicator /></View>
            )}

            <View style={{ padding: 12, backgroundColor: '#0D141C' }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text className="text-gray-300">Distance</Text>
                <Text className="text-white font-semibold">{formatDistance(distanceM)}</Text>
              </View>
              <Pressable
                onPress={() => {
                  if (!pad) return;
                  openNativeMaps(pad.latitude, pad.longitude, pad.name);
                }}
                style={{ marginTop: 10, backgroundColor: '#1E2937', paddingVertical: 12, borderRadius: 12, alignItems: 'center' }}
              >
                <Text className="text-white font-semibold">Open in Maps</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={{ padding: 16, gap: 8 }}>
            <Text className="text-white font-semibold">Launchpad</Text>
            {pad ? (
              <Text className="text-gray-300">{pad.name} — {pad.locality}, {pad.region}</Text>
            ) : (
              <Text className="text-gray-500">Loading launchpad…</Text>
            )}
            <Text className="text-white font-semibold" style={{ marginTop: 12 }}>Status</Text>
            <Text className="text-gray-300">{launch.upcoming ? 'Upcoming' : launch.success === true ? 'Success' : launch.success === false ? 'Failure' : '—'}</Text>
            {!!pad?.details && (
              <>
                <Text className="text-white font-semibold" style={{ marginTop: 12 }}>Pad details</Text>
                <Text className="text-gray-300">{pad.details}</Text>
              </>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}