import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Card, NavBar, Screen, TierBadge, Txt } from '@/components';
import { palette, radius, space } from '@/theme';
import { TIERS, nextTier, tierForIQ, tierProgress } from '@/lib/scoring';
import { useSwingIQ } from '@/store/app';

export default function Tiers() {
  const iq = useSwingIQ();
  const current = tierForIQ(iq);
  const next = nextTier(iq);
  const progress = tierProgress(iq);

  return (
    <Screen scroll glow contentStyle={{ paddingBottom: space.xxl }}>
      <NavBar title="The Ladder" />

      {/* Current standing */}
      <Animated.View entering={FadeInDown.duration(450)}>
        <Card padded={false} style={styles.current}>
          <View style={styles.currentInner}>
            <TierBadge tier={current} size={72} current />
            <View style={{ flex: 1, marginLeft: space.base }}>
              <Txt variant="label" faint>
                CURRENT TIER
              </Txt>
              <Txt variant="h2">{current.name}</Txt>
              <Txt variant="small" dim style={{ marginTop: 2 }}>
                {current.tagline}
              </Txt>
            </View>
          </View>
          {next && (
            <View style={styles.progress}>
              <View style={styles.progressHead}>
                <Txt variant="caption" dim>
                  {iq} Swing IQ
                </Txt>
                <Txt variant="caption" brand>
                  {next.unlock - iq} to {next.name}
                </Txt>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${progress * 100}%` }]} />
              </View>
            </View>
          )}
        </Card>
      </Animated.View>

      <Txt variant="label" dim style={styles.allTitle}>
        ALL 10 TIERS
      </Txt>

      <View style={{ gap: space.md }}>
        {[...TIERS].reverse().map((t, i) => {
          const unlocked = iq >= t.unlock;
          const isCurrent = t.n === current.n;
          return (
            <Animated.View key={t.n} entering={FadeInDown.delay(i * 45)}>
              <Card
                style={StyleSheet.flatten([
                  styles.tierRow,
                  isCurrent && styles.tierCurrent,
                  !unlocked && styles.tierLocked,
                ])}
              >
                <TierBadge tier={t} size={54} locked={!unlocked} />
                <View style={{ flex: 1, marginLeft: space.base }}>
                  <View style={styles.tierNameRow}>
                    <Txt variant="title" color={unlocked ? palette.text : palette.textDim}>
                      {t.name}
                    </Txt>
                    {t.hero && <Ionicons name="star" size={13} color={palette.gold} />}
                  </View>
                  <Txt variant="caption" faint numberOfLines={1} style={{ marginTop: 2 }}>
                    {t.tagline}
                  </Txt>
                </View>
                <View style={styles.tierRight}>
                  {isCurrent ? (
                    <Txt variant="caption" brand>
                      YOU'RE HERE
                    </Txt>
                  ) : unlocked ? (
                    <Ionicons name="checkmark-circle" size={18} color={palette.brand} />
                  ) : (
                    <>
                      <Txt variant="smallMed" faint>
                        {t.unlock}
                      </Txt>
                      <Txt variant="caption" faint>
                        IQ
                      </Txt>
                    </>
                  )}
                </View>
              </Card>
            </Animated.View>
          );
        })}
      </View>

      <Txt variant="caption" faint center style={styles.note}>
        Badges are free & shareable, always. We gate the drills — never the bragging rights.
      </Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  current: { overflow: 'hidden' },
  currentInner: { flexDirection: 'row', alignItems: 'center', padding: space.lg },
  progress: { paddingHorizontal: space.lg, paddingBottom: space.lg },
  progressHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: space.sm },
  track: { height: 8, borderRadius: 8, backgroundColor: palette.surfaceTop, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 8, backgroundColor: palette.brand },
  allTitle: { marginTop: space.xl, marginBottom: space.base },
  tierRow: { flexDirection: 'row', alignItems: 'center' },
  tierCurrent: { borderColor: palette.brand, backgroundColor: palette.brand + '0E' },
  tierLocked: { opacity: 0.72 },
  tierNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tierRight: { alignItems: 'center', minWidth: 54 },
  note: { marginTop: space.xl, maxWidth: 320, alignSelf: 'center' },
});
