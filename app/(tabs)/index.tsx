import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, Card, Chip, CountUp, ScoreRing, Screen, SectionHeader, Sparkline, Txt } from '@/components';
import { palette, radius, scoreColor, space, type, TAB_SCROLL_PAD } from '@/theme';
import {
  PILLARS,
  nextTier,
  tierForIQ,
  tierProgress,
  weakestPillar,
  pillarMeta,
} from '@/lib/scoring';
import { useApp, useProfileSwings, useSwingIQ } from '@/store/app';

export default function Home() {
  const router = useRouter();
  const { welcome } = useLocalSearchParams<{ welcome?: string }>();
  const profile = useApp((s) => s.activeProfile());
  const swings = useProfileSwings();
  const iq = useSwingIQ();

  const tier = tierForIQ(iq);
  const next = nextTier(iq);
  const progress = tierProgress(iq);
  const latest = swings[0];
  const trend = [...swings].reverse().map((s) => s.total);
  const weekDelta = swings.length > 3 ? latest.total - swings[Math.min(swings.length - 1, 4)].total : 0;

  return (
    <Screen scroll glow edgeBottom contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Txt variant="smallMed" dim>
            {welcome ? "You're in. Here's your starting IQ" : 'Welcome back'}
          </Txt>
          <Txt variant="h2">Swing IQ</Txt>
        </View>
        <Pressable style={styles.switcher} onPress={() => router.push('/(tabs)/profile')}>
          <View style={styles.avatar}>
            <Txt variant="smallMed" color={palette.textInverse}>
              {profile?.name?.[0]?.toUpperCase() ?? 'Y'}
            </Txt>
          </View>
          <Txt variant="smallMed" style={{ marginHorizontal: 6 }}>
            {profile?.name ?? 'You'}
          </Txt>
          <Ionicons name="chevron-down" size={14} color={palette.textDim} />
        </Pressable>
      </View>

      {/* Hero: Swing IQ */}
      <Animated.View entering={FadeIn.duration(500)}>
        <Pressable onPress={() => router.push('/tiers')}>
          <Card elevated padded={false} style={styles.hero}>
            <LinearGradient
              colors={['rgba(59,224,129,0.10)', 'transparent']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroInner}>
              <ScoreRing value={iq / 400} size={210} stroke={16} gap={0.26}>
                <Txt variant="label" faint>
                  SWING IQ
                </Txt>
                <CountUp value={iq} style={type.hero} />
                <View style={styles.tierPill}>
                  <Ionicons name={tier.icon as any} size={13} color={tier.hero ? palette.gold : palette.brand} />
                  <Txt variant="smallMed" color={tier.hero ? palette.gold : palette.brand} style={{ marginLeft: 5 }}>
                    {tier.name}
                  </Txt>
                </View>
              </ScoreRing>

              <View style={styles.nextRow}>
                {next ? (
                  <>
                    <View style={styles.nextTrack}>
                      <View style={[styles.nextFill, { width: `${progress * 100}%` }]} />
                    </View>
                    <Txt variant="caption" dim style={styles.nextTxt}>
                      {next.unlock - iq} to {next.name}
                    </Txt>
                  </>
                ) : (
                  <Txt variant="caption" color={palette.gold}>
                    Apex tier reached — Lord of the Swings
                  </Txt>
                )}
              </View>
            </View>
          </Card>
        </Pressable>
      </Animated.View>

      {/* Trend */}
      {trend.length > 1 && (
        <Animated.View entering={FadeInDown.delay(120)}>
          <Card style={styles.trendCard}>
            <View style={{ flex: 1 }}>
              <Txt variant="label" dim>
                RECENT FORM
              </Txt>
              <View style={styles.trendVal}>
                <Ionicons
                  name={weekDelta >= 0 ? 'trending-up' : 'trending-down'}
                  size={18}
                  color={weekDelta >= 0 ? palette.good : palette.weak}
                />
                <Txt variant="title" color={weekDelta >= 0 ? palette.good : palette.weak} style={{ marginLeft: 6 }}>
                  {weekDelta >= 0 ? '+' : ''}
                  {weekDelta} pts
                </Txt>
              </View>
              <Txt variant="caption" faint>
                over your last {Math.min(swings.length, 5)} swings
              </Txt>
            </View>
            <Sparkline data={trend.slice(-10)} width={130} height={52} />
          </Card>
        </Animated.View>
      )}

      {/* Scan CTA */}
      <Animated.View entering={FadeInDown.delay(180)} style={styles.scan}>
        <Button label="Scan a swing" icon="videocam" onPress={() => router.push('/capture')} />
      </Animated.View>

      {/* Latest swing */}
      {latest && (
        <Animated.View entering={FadeInDown.delay(240)}>
          <SectionHeader title="Latest swing" action="History" onAction={() => router.push('/(tabs)/profile')} />
          <Pressable onPress={() => router.push(`/score/${latest.id}`)}>
            <Card elevated>
              <View style={styles.latestHead}>
                <View style={styles.latestScore}>
                  <Txt style={type.h1}>{latest.total}</Txt>
                  <Txt variant="smallMed" faint style={{ marginBottom: 5, marginLeft: 3 }}>
                    /400
                  </Txt>
                </View>
                <Chip
                  label={`Weak: ${pillarMeta(weakestPillar(latest.pillars)).short}`}
                  color={palette.weak}
                  icon="alert-circle"
                />
              </View>
              <View style={styles.miniRow}>
                {PILLARS.map((p) => {
                  const v = latest.pillars[p.key];
                  return (
                    <View key={p.key} style={styles.mini}>
                      <View style={styles.miniTrack}>
                        <View style={[styles.miniFill, { height: `${v}%`, backgroundColor: scoreColor(v) }]} />
                      </View>
                      <Txt variant="caption" faint style={styles.miniLabel}>
                        {p.short}
                      </Txt>
                      <Txt variant="smallMed" color={scoreColor(v)}>
                        {v}
                      </Txt>
                    </View>
                  );
                })}
              </View>
              <View style={styles.viewRow}>
                <Txt variant="smallMed" brand>
                  View full breakdown
                </Txt>
                <Ionicons name="arrow-forward" size={15} color={palette.brand} />
              </View>
            </Card>
          </Pressable>
        </Animated.View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  switcher: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.surfaceHi,
    borderRadius: radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: palette.border,
  },
  avatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: palette.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: { overflow: 'hidden', paddingVertical: space.xl },
  heroInner: { alignItems: 'center' },
  tierPill: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  nextRow: { alignItems: 'center', marginTop: space.lg, width: '70%' },
  nextTrack: {
    width: '100%',
    height: 6,
    borderRadius: 6,
    backgroundColor: palette.surfaceTop,
    overflow: 'hidden',
  },
  nextFill: { height: 6, borderRadius: 6, backgroundColor: palette.brand },
  nextTxt: { marginTop: 8 },
  trendCard: { flexDirection: 'row', alignItems: 'center', marginTop: space.base },
  trendVal: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 2 },
  scan: { marginTop: space.lg, marginBottom: space.xl },
  latestHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.lg },
  latestScore: { flexDirection: 'row', alignItems: 'flex-end' },
  miniRow: { flexDirection: 'row', justifyContent: 'space-between', gap: space.md },
  mini: { flex: 1, alignItems: 'center' },
  miniTrack: {
    width: 30,
    height: 64,
    borderRadius: 8,
    backgroundColor: palette.surfaceTop,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginBottom: 8,
  },
  miniFill: { width: '100%', borderRadius: 8 },
  miniLabel: { marginBottom: 2 },
  viewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: space.lg,
    paddingTop: space.base,
    borderTopWidth: 1,
    borderTopColor: palette.border,
  },
});
