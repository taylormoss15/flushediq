import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card, Chip, Screen, Txt } from '@/components';
import { palette, pillarHue, radius, space } from '@/theme';
import { PILLARS } from '@/lib/scoring';
import { BASICS } from '@/lib/content';
import { TAB_SCROLL_PAD } from '@/theme';

const PILLAR_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  setup: 'accessibility-outline',
  backswing: 'sync-outline',
  impact: 'flash-outline',
  tempo: 'timer-outline',
};

export default function Basics() {
  const router = useRouter();

  return (
    <Screen scroll edgeBottom contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      <View style={styles.header}>
        <Txt variant="h2">Swing Basics</Txt>
        <Chip label="Free" color={palette.brand} icon="lock-open" />
      </View>
      <Txt variant="body" dim style={styles.intro}>
        The model of a great swing, one pillar at a time. Build the mental picture
        first — you can’t copy what you can’t see.
      </Txt>

      <View style={styles.list}>
        {PILLARS.map((p, i) => {
          const b = BASICS[p.key];
          const hue = pillarHue[p.key];
          return (
            <Animated.View key={p.key} entering={FadeInDown.delay(i * 80)}>
              <Pressable onPress={() => router.push(`/basics/${p.key}`)}>
                <Card style={styles.card}>
                  <View style={[styles.icon, { backgroundColor: hue + '1E' }]}>
                    <Ionicons name={PILLAR_ICON[p.key]} size={24} color={hue} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.titleRow}>
                      <Txt variant="title">{p.label}</Txt>
                      <Txt variant="caption" faint>
                        {b.minutes} min read
                      </Txt>
                    </View>
                    <Txt variant="small" dim numberOfLines={2} style={{ marginTop: 3 }}>
                      {p.blurb}
                    </Txt>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={palette.textFaint} />
                </Card>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>

      <Card style={styles.loop} tone="top">
        <Ionicons name="repeat" size={20} color={palette.brand} />
        <Txt variant="small" dim style={{ flex: 1, marginLeft: space.md }}>
          Score low on a pillar → read its model here → drill it in Train → re-score.
          That loop is the whole product.
        </Txt>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.sm },
  intro: { marginBottom: space.lg, maxWidth: 360 },
  list: { gap: space.md },
  card: { flexDirection: 'row', alignItems: 'center', gap: space.base },
  icon: { width: 50, height: 50, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  loop: { flexDirection: 'row', alignItems: 'center', marginTop: space.lg },
});
