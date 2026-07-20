import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { palette, radius } from '@/theme';

interface Props {
  value: number; // 0–1
  color?: string;
  track?: string;
  height?: number;
  delay?: number;
}

export function ProgressBar({
  value,
  color = palette.brand,
  track = palette.surfaceTop,
  height = 8,
  delay = 0,
}: Props) {
  const w = useSharedValue(0);
  useEffect(() => {
    w.value = withTiming(Math.max(0, Math.min(1, value)), { duration: 700 });
  }, [value]);
  const style = useAnimatedStyle(() => ({ width: `${w.value * 100}%` }));

  return (
    <View style={[styles.track, { height, backgroundColor: track, borderRadius: height }]}>
      <Animated.View style={[style, { height, backgroundColor: color, borderRadius: height }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: '100%', overflow: 'hidden', borderRadius: radius.pill },
});
