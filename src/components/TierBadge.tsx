import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { palette, radius, shadow } from '@/theme';
import type { Tier } from '@/lib/scoring';
import { Txt } from './Txt';

interface Props {
  tier: Tier;
  size?: number;
  locked?: boolean;
  current?: boolean;
}

/** The shareable trophy tile. Hero tiers glow gold; locked tiers go quiet. */
export function TierBadge({ tier, size = 76, locked, current }: Props) {
  const gold = tier.hero;
  const colors: [string, string] = locked
    ? [palette.surfaceTop, palette.surfaceHi]
    : gold
      ? [palette.goldBright, palette.goldDim]
      : [palette.brandBright, palette.brandDim];

  const iconColor = locked ? palette.textFaint : palette.textInverse;

  return (
    <View style={[styles.wrap, { width: size }]}>
      <LinearGradient
        colors={colors}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={[
          styles.badge,
          { width: size, height: size, borderRadius: size * 0.28 },
          !locked && (gold ? shadow.soft : shadow.soft),
          current && styles.current,
        ]}
      >
        <Ionicons name={(locked ? 'lock-closed' : tier.icon) as any} size={size * 0.42} color={iconColor} />
      </LinearGradient>
      <Txt variant="caption" faint style={styles.n}>
        {tier.n < 10 ? `0${tier.n}` : tier.n}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  badge: { alignItems: 'center', justifyContent: 'center' },
  current: { borderWidth: 2, borderColor: palette.white },
  n: { marginTop: 6, letterSpacing: 1 },
});
