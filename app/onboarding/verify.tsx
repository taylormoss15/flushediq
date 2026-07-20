import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { NavBar, Screen, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';
import { useApp } from '@/store/app';

const LEN = 6;

export default function Verify() {
  const router = useRouter();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const complete = useApp((s) => s.completeOnboarding);
  const [code, setCode] = useState('');
  const [resend, setResend] = useState(20);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const t = setInterval(() => setResend((r) => (r > 0 ? r - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (code.length === LEN) {
      // Demo: any 6 digits verifies. Real build calls the OTP endpoint here.
      const timer = setTimeout(() => {
        complete(phone ?? '');
        router.replace('/(tabs)?welcome=1');
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [code]);

  const pretty = phone ? `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}` : 'your phone';

  return (
    <Screen glow>
      <NavBar closeIcon="chevron-back" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <Animated.View entering={FadeInDown.duration(450)} style={styles.body}>
          <Txt variant="h1" style={styles.title}>
            Enter the code
          </Txt>
          <Txt variant="body" dim style={styles.sub}>
            Sent to {pretty}
          </Txt>

          <Pressable style={styles.cells} onPress={() => inputRef.current?.focus()}>
            {Array.from({ length: LEN }).map((_, i) => {
              const filled = i < code.length;
              const active = i === code.length;
              return (
                <View key={i} style={[styles.cell, filled && styles.cellFilled, active && styles.cellActive]}>
                  <Txt style={type.h2}>{code[i] ?? ''}</Txt>
                </View>
              );
            })}
          </Pressable>

          <TextInput
            ref={inputRef}
            autoFocus
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, LEN))}
            keyboardType="number-pad"
            style={styles.hidden}
            maxLength={LEN}
          />

          <View style={styles.resendRow}>
            {resend > 0 ? (
              <Txt variant="smallMed" faint>
                Resend code in {resend}s
              </Txt>
            ) : (
              <Pressable onPress={() => setResend(20)} hitSlop={8}>
                <Txt variant="smallMed" brand>
                  Resend code
                </Txt>
              </Pressable>
            )}
          </View>

          <Txt variant="caption" faint center style={styles.demo}>
            Demo build — enter any 6 digits to continue.
          </Txt>
        </Animated.View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { flex: 1, marginTop: space.lg },
  title: { letterSpacing: -0.5 },
  sub: { marginTop: space.md },
  cells: { flexDirection: 'row', justifyContent: 'space-between', marginTop: space.xxl },
  cell: {
    width: 48,
    height: 60,
    borderRadius: radius.md,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellFilled: { borderColor: palette.borderHi, backgroundColor: palette.surfaceHi },
  cellActive: { borderColor: palette.brand },
  hidden: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  resendRow: { marginTop: space.xl, alignItems: 'center' },
  demo: { marginTop: space.base },
});
