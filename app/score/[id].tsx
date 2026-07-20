import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, Card, Chip, CountUp, PillarRow, ScoreRing, Screen, Txt } from '@/components';
import { palette, radius, scoreColor, space, type } from '@/theme';
import { PILLARS, pillarMeta, weakestPillar } from '@/lib/scoring';
import { useApp } from '@/store/app';

function grade(total: number): string {
  const pct = total / 400;
  if (pct >= 0.85) return 'Flushed it';
  if (pct >= 0.68) return 'Really solid';
  if (pct >= 0.5) return 'Good rep';
  if (pct >= 0.35) return 'Rough one';
  return 'Let’s rebuild it';
}

export default function ScoreScreen() {
  const router = useRouter();
  const { id, sample } = useLocalSearchParams<{ id: string; sample?: string }>();
  const swing = useApp((s) => s.swingById(id));
  const isPaid = useApp((s) => s.isPaid());
  const onboarded = useApp((s) => s.onboarded);
  const tease = useApp((s) => s.teaseWeakLink);
  const isSample = sample === '1';

  if (!swing) {
    return (
      <Screen>
        <View style={styles.missing}>
          <Ionicons name="golf-outline" size={40} color={palette.textFaint} />
          <Txt variant="h3" style={{ marginTop: space.base }}>
            Swing not found
          </Txt>
          <Button label="Back to home" variant="secondary" full={false} style={{ marginTop: space.lg }} onPress={() => router.replace('/(tabs)')} />
        </View>
      </Screen>
    );
  }

  const weak = weakestPillar(swing.pillars);
  const weakMeta = pillarMeta(weak);

  const onImprove = () => {
    if (isSample && !onboarded) return router.replace('/onboarding/phone');
    if (isPaid) return router.replace(`/(tabs)/train?pillar=${weak}`);
    router.push(`/paywall?pillar=${weak}`);
  };

  const onDecline = () => {
    if (isSample && !onboarded) return router.replace('/onboarding');
    router.replace('/(tabs)');
  };

  const close = () => (isSample && !onboarded ? router.replace('/onboarding') : router.replace('/(tabs)'));

  return (
    <Screen scroll glow contentStyle={{ paddingBottom: space.xxl }}>
      <View style={styles.top}>
        <Pressable onPress={close} hitSlop={10} style={styles.closeBtn}>
          <Ionicons name="close" size={22} color={palette.text} />
        </Pressable>
        {isSample ? (
          <Chip label="Sample swing" color={palette.gold} icon="sparkles" />
        ) : (
          <Chip label="Just now" color={palette.brand} icon="checkmark-circle" />
        )}
        <View style={styles.closeBtn} />
      </View>

      {/* Hero total */}
      <Animated.View entering={FadeIn.duration(500)} style={styles.hero}>
        <ScoreRing value={swing.total / 400} size={220} stroke={18} gap={0.26} colors={[palette.brandBright, palette.brand]}>
          <Txt variant="label" faint>
            SWING SCORE
          </Txt>
          <View style={styles.totalRow}>
            <CountUp value={swing.total} style={type.hero} />
            <Txt variant="h3" faint style={styles.outOf}>
              /400
            </Txt>
          </View>
          <Txt variant="smallMed" brand>
            {grade(swing.total)}
          </Txt>
        </ScoreRing>
      </Animated.View>

      {/* Pillars */}
      <Animated.View entering={FadeInDown.delay(250)}>
        <Card padded={false} style={styles.pillars}>
          {PILLARS.map((p, i) => (
            <View key={p.key}>
              {i > 0 && <View style={styles.sep} />}
              <PillarRow
                pillar={p.key}
                value={swing.pillars[p.key]}
                weak={p.key === weak}
                lowConfidence={p.key === 'impact' && swing.impactConfidence === 'low'}
                delay={300 + i * 90}
                onPress={() => router.push(`/basics/${p.key}`)}
              />
            </View>
          ))}
        </Card>
      </Animated.View>

      {/* Free diagnosis — the itch */}
      <Animated.View entering={FadeInDown.delay(400)}>
        <View style={styles.diagnosis}>
          <View style={[styles.diagIcon, { backgroundColor: palette.weak + '20' }]}>
            <Ionicons name="locate" size={20} color={palette.weak} />
          </View>
          <View style={{ flex: 1 }}>
            <Txt variant="title">
              {weakMeta.label} is your weak link
            </Txt>
            <Txt variant="small" dim style={{ marginTop: 2 }}>
              {tease
                ? 'It’s the #1 thing holding your swing back right now.'
                : `${swing.pillars[weak]}/100 — the biggest score you’re leaving out there.`}
            </Txt>
          </View>
        </View>
      </Animated.View>

      {/* CTAs */}
      <Animated.View entering={FadeInDown.delay(500)} style={styles.ctas}>
        {isPaid && !isSample ? (
          <Button label={`Fix my ${weakMeta.short}`} icon="barbell" onPress={onImprove} />
        ) : (
          <>
            <LinearGradient
              colors={['rgba(59,224,129,0.14)', 'rgba(59,224,129,0.02)']}
              style={styles.improveWrap}
            >
              <Button label="I'm ready to improve" icon="trending-up" onPress={onImprove} />
              <Txt variant="caption" dim center style={{ marginTop: space.sm }}>
                Unlock the why + the drills that fix your {weakMeta.short.toLowerCase()}
              </Txt>
            </LinearGradient>
            <Pressable onPress={onDecline} style={styles.decline} hitSlop={6}>
              <Txt variant="smallMed" faint center>
                I'm fine hacking my way around the course
              </Txt>
            </Pressable>
          </>
        )}
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.sm },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: palette.surfaceHi,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { alignItems: 'center', marginVertical: space.base },
  totalRow: { flexDirection: 'row', alignItems: 'flex-end' },
  outOf: { marginBottom: 8, marginLeft: 2 },
  pillars: { marginTop: space.base, paddingVertical: space.xs },
  sep: { height: 1, backgroundColor: palette.border, marginHorizontal: space.base },
  diagnosis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginTop: space.lg,
    padding: space.base,
    borderRadius: radius.lg,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.weak + '2A',
  },
  diagIcon: { width: 42, height: 42, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  ctas: { marginTop: space.xl },
  improveWrap: { borderRadius: radius.xl, padding: space.md, paddingBottom: space.base },
  decline: { paddingVertical: space.base, marginTop: space.xs },
});
