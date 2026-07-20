import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, Chip, NavBar, Screen, Txt } from '@/components';
import { palette, radius, space } from '@/theme';
import { pillarMeta } from '@/lib/scoring';
import { drillById } from '@/lib/content';
import { useApp } from '@/store/app';

export default function DrillDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isPaid = useApp((s) => s.isPaid());
  const drill = drillById(id);

  if (!drill) {
    return (
      <Screen>
        <NavBar closeIcon="chevron-back" />
        <Txt variant="h3">Drill not found</Txt>
      </Screen>
    );
  }

  if (!isPaid) {
    return (
      <Screen glow>
        <NavBar closeIcon="chevron-back" />
        <View style={styles.locked}>
          <View style={styles.lockTile}>
            <Ionicons name="lock-closed" size={26} color={palette.gold} />
          </View>
          <Txt variant="h3" center style={{ marginTop: space.base }}>
            This drill is part of Pro
          </Txt>
          <Button label="Unlock drills" variant="gold" style={{ marginTop: space.lg }} full={false} onPress={() => router.push(`/paywall?pillar=${drill.pillar}`)} />
        </View>
      </Screen>
    );
  }

  const meta = pillarMeta(drill.pillar);

  return (
    <Screen scroll contentStyle={{ paddingBottom: space.xxl }}>
      <NavBar title={meta.label} closeIcon="chevron-back" />

      <Animated.View entering={FadeInDown.duration(400)}>
        <View style={styles.metaRow}>
          <Chip label={drill.level} color={palette.brand} />
          <Chip label={`${drill.minutes} min`} color={palette.textDim} icon="time-outline" />
        </View>
        <Txt variant="h1" style={styles.title}>
          {drill.title}
        </Txt>

        <Card style={styles.fixes} tone="top">
          <Ionicons name="bulb" size={18} color={palette.gold} />
          <View style={{ flex: 1, marginLeft: space.md }}>
            <Txt variant="label" dim style={{ marginBottom: 3 }}>
              WHY THIS WORKS
            </Txt>
            <Txt variant="bodyMed">{drill.fixes}</Txt>
          </View>
        </Card>
      </Animated.View>

      <Txt variant="label" dim style={styles.stepsTitle}>
        THE DRILL
      </Txt>
      {drill.steps.map((s, i) => (
        <Animated.View key={i} entering={FadeInDown.delay(100 + i * 70)} style={styles.step}>
          <View style={styles.stepNum}>
            <Txt variant="smallMed" color={palette.textInverse}>
              {i + 1}
            </Txt>
          </View>
          <Txt variant="body" style={{ flex: 1, marginTop: 4 }}>
            {s}
          </Txt>
        </Animated.View>
      ))}

      <View style={styles.footer}>
        <Button label="Drilled it — re-scan my swing" icon="videocam" onPress={() => router.replace('/capture')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  locked: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  lockTile: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: palette.gold + '1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: { flexDirection: 'row', gap: space.sm },
  title: { marginTop: space.md, letterSpacing: -0.5 },
  fixes: { flexDirection: 'row', alignItems: 'flex-start', marginTop: space.lg },
  stepsTitle: { marginTop: space.xxl, marginBottom: space.base },
  step: { flexDirection: 'row', gap: space.md, marginBottom: space.lg },
  stepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: palette.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { marginTop: space.base },
});
