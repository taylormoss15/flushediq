import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, Chip, Screen, SectionHeader, Txt } from '@/components';
import { palette, radius, scoreColor, space, TAB_SCROLL_PAD } from '@/theme';
import { PILLARS, pillarMeta, weakestPillar, type PillarKey } from '@/lib/scoring';
import { DRILLS, drillsForPillar, type Drill } from '@/lib/content';
import { useApp, useProfileSwings } from '@/store/app';

export default function Train() {
  const router = useRouter();
  const params = useLocalSearchParams<{ pillar?: PillarKey }>();
  const isPaid = useApp((s) => s.isPaid());
  const swings = useProfileSwings();
  const latest = swings[0];

  const weak: PillarKey = params.pillar ?? (latest ? weakestPillar(latest.pillars) : 'impact');

  if (!isPaid) return <LockedTrain weak={weak} weakScore={latest?.pillars[weak]} />;

  const ordered = [weak, ...PILLARS.map((p) => p.key).filter((k) => k !== weak)];

  return (
    <Screen scroll edgeBottom contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      <View style={styles.header}>
        <Txt variant="h2">Train</Txt>
        <Chip label="Pro" color={palette.gold} icon="sparkles" solid />
      </View>

      {/* Focus card */}
      <Animated.View entering={FadeInDown.duration(400)}>
        <Card padded={false} style={styles.focus}>
          <LinearGradient colors={['rgba(255,93,93,0.12)', 'transparent']} style={StyleSheet.absoluteFill} />
          <View style={styles.focusInner}>
            <Chip label="Your focus" color={palette.weak} icon="locate" />
            <Txt variant="h2" style={{ marginTop: space.sm }}>
              Raise your {pillarMeta(weak).short}
            </Txt>
            <Txt variant="small" dim style={{ marginTop: 4 }}>
              {latest ? `Scored ${latest.pillars[weak]}/100 last swing. ` : ''}
              Start with the drill below, then re-scan to see it move.
            </Txt>
          </View>
        </Card>
      </Animated.View>

      {ordered.map((key, si) => (
        <View key={key} style={{ marginTop: space.xl }}>
          <SectionHeader
            title={key === weak ? `${pillarMeta(key).short} · your weak link` : pillarMeta(key).label}
          />
          <View style={{ gap: space.md }}>
            {drillsForPillar(key).map((d, i) => (
              <Animated.View key={d.id} entering={FadeInDown.delay(si * 40 + i * 60)}>
                <DrillCard drill={d} onPress={() => router.push(`/drill/${d.id}`)} />
              </Animated.View>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}

function DrillCard({ drill, onPress }: { drill: Drill; onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      <Card style={styles.drill}>
        <View style={styles.drillIcon}>
          <Ionicons name="barbell" size={20} color={palette.brand} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.drillTop}>
            <Chip label={drill.level} color={palette.textDim} />
            <Txt variant="caption" faint>
              {drill.minutes} min
            </Txt>
          </View>
          <Txt variant="title" style={{ marginTop: 6 }}>
            {drill.title}
          </Txt>
          <Txt variant="small" dim numberOfLines={2} style={{ marginTop: 2 }}>
            {drill.fixes}
          </Txt>
        </View>
        <Ionicons name="chevron-forward" size={18} color={palette.textFaint} />
      </Card>
    </Pressable>
  );
}

function LockedTrain({ weak, weakScore }: { weak: PillarKey; weakScore?: number }) {
  const router = useRouter();
  const meta = pillarMeta(weak);
  return (
    <Screen scroll edgeBottom glow contentStyle={{ paddingBottom: TAB_SCROLL_PAD }}>
      <View style={styles.header}>
        <Txt variant="h2">Train</Txt>
        <Chip label="Pro" color={palette.gold} icon="lock-closed" />
      </View>

      <Animated.View entering={FadeInDown.duration(450)}>
        <Card padded={false} style={styles.lockHero}>
          <LinearGradient colors={['rgba(255,194,77,0.14)', 'transparent']} style={StyleSheet.absoluteFill} />
          <View style={styles.lockInner}>
            <View style={styles.lockTile}>
              <Ionicons name="lock-closed" size={26} color={palette.gold} />
            </View>
            <Txt variant="h2" center style={{ marginTop: space.base }}>
              Your drill plan is locked
            </Txt>
            <Txt variant="body" dim center style={{ marginTop: space.sm, maxWidth: 320 }}>
              We found your weak link — {meta.label}{weakScore ? ` at ${weakScore}/100` : ''}. Unlock the
              drills that raise it, personalized to your swing.
            </Txt>
            <Button label="Unlock my fix" icon="sparkles" variant="gold" style={{ marginTop: space.lg }} onPress={() => router.push(`/paywall?pillar=${weak}`)} />
          </View>
        </Card>
      </Animated.View>

      {/* Blurred preview of what's inside */}
      <SectionHeader title="What's inside" style={{ marginTop: space.xl }} />
      <View style={{ gap: space.md }}>
        {Object.values(DRILLS).flat().slice(0, 4).map((d) => (
          <Card key={d.id} style={styles.previewDrill}>
            <View style={styles.drillIcon}>
              <Ionicons name="barbell" size={20} color={palette.textFaint} />
            </View>
            <View style={{ flex: 1 }}>
              <Txt variant="title" numberOfLines={1}>
                {d.title}
              </Txt>
              <Txt variant="small" faint numberOfLines={1} style={{ marginTop: 2 }}>
                {pillarMeta(d.pillar).label} · {d.minutes} min
              </Txt>
            </View>
            <Ionicons name="lock-closed" size={16} color={palette.textFaint} />
          </Card>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.base },
  focus: { overflow: 'hidden' },
  focusInner: { padding: space.lg },
  drill: { flexDirection: 'row', alignItems: 'center', gap: space.base },
  drillIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: palette.brand + '18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  drillTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lockHero: { overflow: 'hidden' },
  lockInner: { padding: space.xl, alignItems: 'center' },
  lockTile: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: palette.gold + '1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewDrill: { flexDirection: 'row', alignItems: 'center', gap: space.base, opacity: 0.6 },
});
