import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { palette, radius, shadow, space, type } from '@/theme';
import { Txt } from './Txt';

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold';

interface Props {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  full?: boolean;
  small?: boolean;
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  disabled,
  full = true,
  small,
  style,
}: Props) {
  const scale = useSharedValue(1);
  const aStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const press = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    onPress?.();
  };

  const fg =
    variant === 'primary' ? palette.textInverse
    : variant === 'gold' ? palette.textInverse
    : variant === 'secondary' ? palette.text
    : palette.textDim;

  const inner = (
    <View style={[styles.row, small && styles.rowSmall]}>
      {icon && <Ionicons name={icon} size={small ? 16 : 19} color={fg} style={styles.iconL} />}
      <Txt
        style={[type.title, { color: fg }, small && { fontSize: 14 }]}
        numberOfLines={1}
      >
        {label}
      </Txt>
      {iconRight && <Ionicons name={iconRight} size={small ? 16 : 19} color={fg} style={styles.iconR} />}
    </View>
  );

  return (
    <AnimatedPressable
      onPress={press}
      onPressIn={() => (scale.value = withTiming(0.96, { duration: 90 }))}
      onPressOut={() => (scale.value = withTiming(1, { duration: 140 }))}
      disabled={disabled}
      style={[
        aStyle,
        full && styles.full,
        { opacity: disabled ? 0.45 : 1 },
        style,
      ]}
    >
      {variant === 'primary' || variant === 'gold' ? (
        <LinearGradient
          colors={
            variant === 'primary'
              ? [palette.brandBright, palette.brand]
              : [palette.goldBright, palette.gold]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.base, small && styles.baseSmall, variant === 'primary' ? shadow.glow : shadow.soft]}
        >
          {inner}
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.base,
            small && styles.baseSmall,
            variant === 'secondary' ? styles.secondary : styles.ghost,
          ]}
        >
          {inner}
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  full: { alignSelf: 'stretch' },
  base: {
    height: 56,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  baseSmall: { height: 42, paddingHorizontal: space.base },
  secondary: {
    backgroundColor: palette.surfaceHi,
    borderWidth: 1,
    borderColor: palette.borderHi,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: palette.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  rowSmall: {},
  iconL: { marginRight: space.sm },
  iconR: { marginLeft: space.sm },
});
