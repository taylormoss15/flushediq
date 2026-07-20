import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, Chip, NavBar, Screen, Txt } from '@/components';
import { palette, radius, space } from '@/theme';
import { pillarMeta, type PillarKey } from '@/lib/scoring';
import { BASICS } from '@/lib/content';
import { useApp } from '@/store/app';

export default function BasicsDetail() {
  const router = useRouter();
  const { pillar } = useLocalSearchParams<{ pillar: PillarKey }>();
  const isPaid = useApp((s) => s.isPaid());
  const b = BASICS[pillar];
  const meta = pillarMeta(pillar);

  if (!b) {
    return (
      <Screen>
        <NavBar closeIcon="chevron-back" />
        <Txt variant="h3">Not found</Txt>
      </Screen>
    );
  }

  return (
    <Screen scroll contentStyle={{ paddingBottom: space.xxl }}>
      <NavBar title="Swing Basics" closeIcon="chevron-back" right={<Chip label="Free" color={palette.brand} />} />

      <Animated.View entering={FadeInDown.duration(400)}>
        <Txt variant="label" brand>
          PILLAR · {meta.label.toUpperCase()}
        </Txt>
        <Txt variant="h1" style={styles.title}>
          {meta.label}
        </Txt>
        <Txt variant="body" dim style={styles.intro}>
          {b.intro}
        </Txt>
      </Animated.View>

      {b.sections.map((s, i) => (
        <Animated.View key={s.heading} entering={FadeInDown.delay(100 + i * 70)} style={styles.section}>
          <View style={styles.sectionHead}>
            <View style={styles.dot} />
            <Txt variant="h3">{s.heading}</Txt>
          </View>
          <Txt variant="body" dim style={styles.body}>
            {s.body}
          </Txt>
        </Animated.View>
      ))}

      <Animated.View entering={FadeInDown.delay(400)}>
        <Card style={styles.checklist} tone="top">
          <Txt variant="label" dim style={{ marginBottom: space.md }}>
            THE QUICK CHECKLIST
          </Txt>
          {b.checklist.map((c) => (
            <View key={c} style={styles.checkItem}>
              <Ionicons name="checkmark-circle" size={18} color={palette.brand} />
              <Txt variant="bodyMed" style={{ marginLeft: space.sm, flex: 1 }}>
                {c}
              </Txt>
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Bridge to the paid drill */}
      <Animated.View entering={FadeInDown.delay(480)} style={styles.bridge}>
        <Txt variant="small" dim center style={{ marginBottom: space.md }}>
          Know the model. Now train it.
        </Txt>
        <Button
          label={isPaid ? `${meta.short} drills` : `Unlock ${meta.short} drills`}
          icon={isPaid ? 'barbell' : 'lock-closed'}
          variant={isPaid ? 'primary' : 'secondary'}
          onPress={() => (isPaid ? router.push(`/(tabs)/train?pillar=${pillar}`) : router.push(`/paywall?pillar=${pillar}`))}
        />
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: space.xs, letterSpacing: -0.5 },
  intro: { marginTop: space.md },
  section: { marginTop: space.xl },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: space.sm },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: palette.brand, marginRight: space.md },
  body: { marginLeft: 20 },
  checklist: { marginTop: space.xxl },
  checkItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7 },
  bridge: { marginTop: space.xxl },
});
