import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Card, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';
import { useApp } from '@/store/app';

type Stage = 'intro' | 'faceon' | 'dtl' | 'analyzing';

const ANALYZE_STEPS = [
  'Detecting pose landmarks…',
  'Tracking shoulders, hips & wrists…',
  'Grading setup & backswing…',
  'Measuring impact & tempo…',
  'Scoring your swing…',
];

export default function Capture() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const captureSwing = useApp((s) => s.captureSwing);
  const [stage, setStage] = useState<Stage>('intro');

  if (stage === 'analyzing') return <Analyzing onDone={() => {
    const id = captureSwing();
    router.replace(`/score/${id}`);
  }} />;

  if (stage === 'intro') {
    return (
      <View style={[styles.root, { paddingTop: insets.top + space.sm }]}>
        <View style={styles.introHeader}>
          <Pressable onPress={() => router.back()} hitSlop={10} style={styles.closeBtn}>
            <Ionicons name="close" size={22} color={palette.text} />
          </Pressable>
        </View>
        <Animated.View entering={FadeInDown.duration(450)} style={styles.introBody}>
          <Txt variant="h1" style={styles.introTitle}>
            Two angles.{'\n'}One honest score.
          </Txt>
          <Txt variant="body" dim style={styles.introSub}>
            A score needs both views — one camera can't see enough to be trusted.
            Film the same swing twice, or prop your phone and swing.
          </Txt>

          <View style={styles.viewCards}>
            <ViewCard n={1} icon="body-outline" title="Face-on" desc="Camera faces you head-on. Grades weight shift, turn vs. sway." />
            <ViewCard n={2} icon="walk-outline" title="Down-the-line" desc="Camera behind, along the target line. Grades swing path & plane." />
          </View>
        </Animated.View>

        <View style={[styles.introFooter, { paddingBottom: insets.bottom + space.base }]}>
          <Button label="Start recording" icon="videocam" onPress={() => setStage('faceon')} />
          <Pressable onPress={() => setStage('analyzing')} style={styles.demoLink} hitSlop={8}>
            <Ionicons name="flash-outline" size={16} color={palette.textDim} />
            <Txt variant="smallMed" dim style={{ marginLeft: 6 }}>
              Not at the range? Score a demo swing
            </Txt>
          </Pressable>
        </View>
      </View>
    );
  }

  // Viewfinder for faceon / dtl
  const isFaceOn = stage === 'faceon';
  return (
    <Viewfinder
      key={stage}
      step={isFaceOn ? 1 : 2}
      title={isFaceOn ? 'Face-on' : 'Down-the-line'}
      hint={isFaceOn ? 'Stand facing the camera, full body in frame' : 'Camera behind you, down the target line'}
      onCaptured={() => setStage(isFaceOn ? 'dtl' : 'analyzing')}
      onBack={() => (isFaceOn ? router.back() : setStage('faceon'))}
    />
  );
}

function ViewCard({ n, icon, title, desc }: { n: number; icon: keyof typeof Ionicons.glyphMap; title: string; desc: string }) {
  return (
    <Card style={styles.viewCard}>
      <View style={styles.viewIcon}>
        <Ionicons name={icon} size={24} color={palette.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.viewTitleRow}>
          <View style={styles.viewNum}>
            <Txt variant="caption" color={palette.textInverse}>
              {n}
            </Txt>
          </View>
          <Txt variant="title">{title}</Txt>
        </View>
        <Txt variant="small" dim style={{ marginTop: 4 }}>
          {desc}
        </Txt>
      </View>
    </Card>
  );
}

function Viewfinder({
  step,
  title,
  hint,
  onCaptured,
  onBack,
}: {
  step: number;
  title: string;
  hint: string;
  onCaptured: () => void;
  onBack: () => void;
}) {
  const insets = useSafeAreaInsets();
  const [recording, setRecording] = useState(false);
  const ring = useSharedValue(1);

  const record = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
    setRecording(true);
    ring.value = withRepeat(withTiming(0.7, { duration: 500 }), -1, true);
    // Simulate a ~2s capture. Real build records via expo-camera here.
    setTimeout(() => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      onCaptured();
    }, 2100);
  };

  const recStyle = useAnimatedStyle(() => ({ transform: [{ scale: ring.value }] }));

  return (
    <View style={styles.finder}>
      {/* Simulated camera surface — expo-camera <CameraView> mounts here in the real build. */}
      <LinearGradient colors={['#0E1512', '#060A08']} style={StyleSheet.absoluteFill} />

      {/* Pose framing guide */}
      <View style={styles.guideWrap} pointerEvents="none">
        <Ionicons name="body" size={200} color={recording ? palette.brand + '55' : palette.borderHi} />
        <View style={[styles.corner, styles.tl]} />
        <View style={[styles.corner, styles.tr]} />
        <View style={[styles.corner, styles.bl]} />
        <View style={[styles.corner, styles.br]} />
      </View>

      {/* Top bar */}
      <View style={[styles.finderTop, { paddingTop: insets.top + space.sm }]}>
        <Pressable onPress={onBack} hitSlop={10} style={styles.closeBtn}>
          <Ionicons name="chevron-back" size={22} color={palette.white} />
        </Pressable>
        <View style={styles.stepPill}>
          <Txt variant="smallMed" color={palette.white}>
            {title} · {step} of 2
          </Txt>
        </View>
        <View style={styles.closeBtn} />
      </View>

      {/* Hint */}
      <Animated.View entering={FadeIn} style={styles.hint}>
        <Txt variant="smallMed" color={palette.white} center>
          {recording ? 'Recording — make your swing' : hint}
        </Txt>
      </Animated.View>

      {/* Shutter */}
      <View style={[styles.finderBottom, { paddingBottom: insets.bottom + space.xl }]}>
        <Pressable onPress={record} disabled={recording}>
          <Animated.View style={[styles.shutterOuter, recStyle]}>
            <View style={[styles.shutterInner, recording && styles.shutterRec]} />
          </Animated.View>
        </Pressable>
      </View>
    </View>
  );
}

function Analyzing({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.ease) }), -1, false);
    const iv = setInterval(() => setStep((s) => Math.min(s + 1, ANALYZE_STEPS.length - 1)), 620);
    const done = setTimeout(onDone, ANALYZE_STEPS.length * 620 + 400);
    return () => {
      clearInterval(iv);
      clearTimeout(done);
    };
  }, []);

  const scanStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + pulse.value * 0.7,
    transform: [{ translateY: -60 + pulse.value * 120 }],
  }));
  const glowStyle = useAnimatedStyle(() => ({ transform: [{ scale: 0.9 + pulse.value * 0.25 }], opacity: 0.4 + pulse.value * 0.3 }));

  return (
    <View style={styles.analyzing}>
      <View style={styles.analyzeVisual}>
        <Animated.View style={[styles.analyzeGlow, glowStyle]} />
        <Ionicons name="body" size={150} color={palette.brand} />
        <Animated.View style={[styles.scanline, scanStyle]} />
      </View>
      <Txt variant="h2" center style={{ marginTop: space.xxl }}>
        Analyzing your swing
      </Txt>
      <Animated.View key={step} entering={FadeIn.duration(300)}>
        <Txt variant="bodyMed" brand center style={{ marginTop: space.sm }}>
          {ANALYZE_STEPS[step]}
        </Txt>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.bg, paddingHorizontal: space.lg },
  introHeader: { flexDirection: 'row' },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: palette.surfaceHi,
    alignItems: 'center',
    justifyContent: 'center',
  },
  introBody: { flex: 1, marginTop: space.xl },
  introTitle: { letterSpacing: -0.5 },
  introSub: { marginTop: space.base, maxWidth: 360 },
  viewCards: { marginTop: space.xxl, gap: space.base },
  viewCard: { flexDirection: 'row', alignItems: 'center', gap: space.base },
  viewIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: palette.brand + '18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewTitleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  viewNum: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: palette.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  introFooter: {},
  demoLink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: space.base },

  // viewfinder
  finder: { flex: 1, backgroundColor: '#060A08' },
  guideWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  corner: { position: 'absolute', width: 34, height: 34, borderColor: palette.white + '55' },
  tl: { top: '22%', left: '14%', borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 6 },
  tr: { top: '22%', right: '14%', borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 6 },
  bl: { bottom: '20%', left: '14%', borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 6 },
  br: { bottom: '20%', right: '14%', borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 6 },
  finderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.lg,
  },
  stepPill: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: space.base,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: palette.borderHi,
  },
  hint: {
    position: 'absolute',
    bottom: 190,
    left: space.lg,
    right: space.lg,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingVertical: space.sm,
    borderRadius: radius.pill,
  },
  finderBottom: { marginTop: 'auto', alignItems: 'center' },
  shutterOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 4,
    borderColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: palette.weak },
  shutterRec: { width: 30, height: 30, borderRadius: 8, backgroundColor: palette.weak },

  // analyzing
  analyzing: { flex: 1, backgroundColor: palette.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.xl },
  analyzeVisual: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center' },
  analyzeGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: palette.brandGlow,
  },
  scanline: {
    position: 'absolute',
    width: 170,
    height: 3,
    borderRadius: 3,
    backgroundColor: palette.brandBright,
    shadowColor: palette.brand,
    shadowOpacity: 0.9,
    shadowRadius: 8,
  },
});
