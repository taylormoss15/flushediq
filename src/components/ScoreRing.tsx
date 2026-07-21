import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { palette } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  /** 0–1 progress. */
  value: number;
  size?: number;
  stroke?: number;
  colors?: [string, string];
  track?: string;
  children?: ReactNode;
  delay?: number;
  /** Leave a gap at the bottom (gauge look) — fraction of the circle, 0–0.3. */
  gap?: number;
}

export function ScoreRing({
  value,
  size = 220,
  stroke = 16,
  colors = [palette.brandBright, palette.brand],
  track = palette.surfaceHi,
  children,
  delay = 150,
  gap = 0,
}: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const arc = c * (1 - gap);
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withTiming(Math.max(0, Math.min(1, value)), { duration: 1100, easing: Easing.out(Easing.cubic) }),
    );
  }, [value]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: arc * (1 - progress.value),
  }));

  // Rotate so the gap (if any) sits at the bottom, else start at top (-90°).
  const rotation = gap > 0 ? 90 + gap * 180 : -90;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={colors[0]} />
            <Stop offset="100%" stopColor={colors[1]} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={track}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${arc} ${c}`}
          strokeLinecap="round"
          rotation={rotation}
          origin={`${size / 2}, ${size / 2}`}
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${arc} ${c}`}
          animatedProps={animatedProps}
          strokeLinecap="round"
          rotation={rotation}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.center}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
});
