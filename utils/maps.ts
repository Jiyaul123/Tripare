import { Linking, Platform } from 'react-native';

export function openNativeMaps(lat: number, lon: number, label = 'Launchpad') {
  const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
  const latLng = `${lat},${lon}`;
  const url = Platform.select({
    ios: `${scheme}${encodeURIComponent(label)}@${latLng}`,
    android: `${scheme}${latLng}(${encodeURIComponent(label)})`
  });
  if (url) Linking.openURL(url);
}