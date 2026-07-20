import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, CountUp, ScoreRing, Screen, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';
import { useApp } from '@/store/app';

export default function Welcome() {
  const router = useRouter();
  const generateSample = useApp((s) => s.generateSample);

  const onSample = () => {
    const id = generateSample();
    router.push(`/score/${id}?sample=1`);
  };

  return (
    <Screen glow contentStyle={styles.wrap}>
      <Animated.View entering={FadeInDown.duration(500)} style={styles.brandRow}>
        <LinearGradient colors={[palette.brandBright, palette.brandDim]} style={styles.logo}>
          <Ionicons name="golf" size={20} color={palette.textInverse} />
        </LinearGradient>
        <Txt variant="label" style={styles.wordmark}>
          FLUSHED IQ
        </Txt>
      </Animated.View>

      <View style={styles.hero}>
        <Animated.View entering={FadeIn.delay(200).duration(700)}>
          <ScoreRing value={0.78} size={230} stroke={18} gap={0.28}>
            <Txt variant="label" faint>
              SWING IQ
            </Txt>
            <CountUp value={312} style={type.hero} color={palette.text} delay={400} />
            <Txt variant="smallMed" brand>
              Birdie Bandit
            </Txt>
          </ScoreRing>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(500).duration(600)} style={styles.copy}>
          <Txt variant="h1" center style={styles.headline}>
            Every swing,{'\n'}scored 0–400.
          </Txt>
          <Txt variant="body" dim center style={styles.sub}>
            Film it face-on and down-the-line. Get four honest sub-scores and a
            Swing IQ that rewards the swing you can repeat — not your one lucky rep.
          </Txt>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInDown.delay(700).duration(600)} style={styles.actions}>
        <Button label="Scan my swing" icon="videocam" onPress={() => router.push('/onboarding/phone')} />
        <Pressable onPress={onSample} style={styles.sample} hitSlop={8}>
          <Ionicons name="play-circle-outline" size={18} color={palette.textDim} />
          <Txt variant="bodyMed" dim style={{ marginLeft: 6 }}>
            Watch a sample score first
          </Txt>
        </Pressable>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginTop: space.sm },
  logo: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: space.sm,
  },
  wordmark: { letterSpacing: 2, fontSize: 13 },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  copy: { marginTop: space.xxl, alignItems: 'center' },
  headline: { letterSpacing: -0.5 },
  sub: { marginTop: space.md, paddingHorizontal: space.sm, maxWidth: 360 },
  actions: { marginBottom: space.base },
  sample: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: space.base,
    marginTop: space.xs,
  },
});
