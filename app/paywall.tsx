import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, NavBar, Screen, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';
import { pillarMeta, type PillarKey } from '@/lib/scoring';
import { useApp } from '@/store/app';

const FEATURES = [
  { icon: 'bulb', title: 'The why behind every weak score', desc: 'Exactly what’s costing you points, in plain language.' },
  { icon: 'barbell', title: 'Targeted drills for your weak pillar', desc: 'Do-this-now fixes mapped to what you scored lowest.' },
  { icon: 'trending-up', title: 'A progression plan', desc: 'Next-step coaching that grows with your Swing IQ.' },
  { icon: 'people', title: 'Add your kids', desc: 'Family profiles with their own scores & progress.' },
] as const;

type Plan = 'annual' | 'monthly';

export default function Paywall() {
  const router = useRouter();
  const { pillar } = useLocalSearchParams<{ pillar?: PillarKey }>();
  const setSubscription = useApp((s) => s.setSubscription);
  const [plan, setPlan] = useState<Plan>('annual');

  const weak = pillar ? pillarMeta(pillar) : null;

  const unlock = () => {
    // Real build hands off to Stripe web checkout (email captured there, per §5/§7).
    setSubscription('paid');
    router.replace(pillar ? `/(tabs)/train?pillar=${pillar}` : '/(tabs)/train');
  };

  return (
    <Screen scroll glow contentStyle={{ paddingBottom: space.xxl }}>
      <NavBar />
      <Animated.View entering={FadeInDown.duration(450)}>
        <View style={styles.crown}>
          <LinearGradient colors={[palette.goldBright, palette.goldDim]} style={styles.crownTile}>
            <Ionicons name="lock-open" size={26} color={palette.textInverse} />
          </LinearGradient>
        </View>
        <Txt variant="h1" center style={styles.title}>
          {weak ? `Fix your ${weak.short}` : 'Unlock your fix'}
        </Txt>
        <Txt variant="body" dim center style={styles.sub}>
          Your score is free, forever. This unlocks the treatment — the why and the
          drills that actually raise {weak ? `your ${weak.short.toLowerCase()}` : 'your weak pillar'}.
        </Txt>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120)} style={styles.features}>
        {FEATURES.map((f) => (
          <View key={f.title} style={styles.feature}>
            <View style={styles.featIcon}>
              <Ionicons name={f.icon as any} size={18} color={palette.brand} />
            </View>
            <View style={{ flex: 1 }}>
              <Txt variant="title">{f.title}</Txt>
              <Txt variant="small" dim style={{ marginTop: 1 }}>
                {f.desc}
              </Txt>
            </View>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200)} style={styles.credRow}>
        <Ionicons name="shield-checkmark" size={15} color={palette.textDim} />
        <Txt variant="caption" dim style={{ marginLeft: 6 }}>
          Drills authored & vetted by a PGA teaching pro
        </Txt>
      </Animated.View>

      {/* Plans */}
      <Animated.View entering={FadeInDown.delay(260)} style={styles.plans}>
        <PlanCard
          label="Annual"
          price="$59.99"
          per="/yr"
          note="Just $5/mo · best value"
          selected={plan === 'annual'}
          badge="SAVE 50%"
          onPress={() => setPlan('annual')}
        />
        <PlanCard
          label="Monthly"
          price="$9.99"
          per="/mo"
          note="Cancel anytime"
          selected={plan === 'monthly'}
          onPress={() => setPlan('monthly')}
        />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(320)} style={styles.footer}>
        <Button label="Start 7-day free trial" icon="sparkles" variant="gold" onPress={unlock} />
        <View style={styles.secureRow}>
          <Ionicons name="lock-closed" size={12} color={palette.textFaint} />
          <Txt variant="caption" faint style={{ marginLeft: 5 }}>
            Secure checkout via web · cancel anytime · badges stay free
          </Txt>
        </View>
      </Animated.View>
    </Screen>
  );
}

function PlanCard({
  label,
  price,
  per,
  note,
  selected,
  badge,
  onPress,
}: {
  label: string;
  price: string;
  per: string;
  note: string;
  selected: boolean;
  badge?: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      <Card
        style={StyleSheet.flatten([styles.plan, selected && styles.planSelected])}
        tone={selected ? 'top' : 'default'}
      >
        {badge && (
          <View style={styles.planBadge}>
            <Txt variant="caption" color={palette.textInverse}>
              {badge}
            </Txt>
          </View>
        )}
        <View style={styles.planHead}>
          <Txt variant="title">{label}</Txt>
          <Ionicons
            name={selected ? 'radio-button-on' : 'radio-button-off'}
            size={20}
            color={selected ? palette.brand : palette.textFaint}
          />
        </View>
        <View style={styles.priceRow}>
          <Txt style={type.h2}>{price}</Txt>
          <Txt variant="smallMed" faint style={{ marginBottom: 3 }}>
            {per}
          </Txt>
        </View>
        <Txt variant="caption" dim style={{ marginTop: 4 }}>
          {note}
        </Txt>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  crown: { alignItems: 'center', marginTop: space.sm },
  crownTile: { width: 60, height: 60, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: space.base, letterSpacing: -0.5 },
  sub: { marginTop: space.md, maxWidth: 360, alignSelf: 'center' },
  features: { marginTop: space.xl, gap: space.base },
  feature: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  featIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: palette.brand + '18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  credRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: space.xl },
  plans: { flexDirection: 'row', gap: space.md, marginTop: space.base },
  plan: { paddingVertical: space.base },
  planSelected: { borderColor: palette.brand },
  planBadge: {
    position: 'absolute',
    top: -9,
    right: space.md,
    backgroundColor: palette.gold,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  planHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, marginTop: space.sm },
  footer: { marginTop: space.xl },
  secureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: space.md },
});
