import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, NavBar, Screen, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';

function formatPhone(digits: string): string {
  const d = digits.slice(0, 10);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export default function Phone() {
  const router = useRouter();
  const [digits, setDigits] = useState('');
  const inputRef = useRef<TextInput>(null);
  const valid = digits.length === 10;

  return (
    <Screen glow>
      <NavBar closeIcon="chevron-back" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <Animated.View entering={FadeInDown.duration(450)} style={styles.body}>
          <Txt variant="h1" style={styles.title}>
            What's your number?
          </Txt>
          <Txt variant="body" dim style={styles.sub}>
            We'll text a code to verify it. No email, no password — that's the whole
            signup.
          </Txt>

          <Pressable style={styles.field} onPress={() => inputRef.current?.focus()}>
            <View style={styles.cc}>
              <Txt variant="h3">🇺🇸</Txt>
              <Txt variant="h3" style={{ marginLeft: 6 }}>
                +1
              </Txt>
            </View>
            <View style={styles.divider} />
            <TextInput
              ref={inputRef}
              autoFocus
              value={formatPhone(digits)}
              onChangeText={(t) => setDigits(t.replace(/\D/g, '').slice(0, 10))}
              keyboardType="number-pad"
              placeholder="(555) 123-4567"
              placeholderTextColor={palette.textFaint}
              style={styles.input}
              maxLength={16}
            />
          </Pressable>

          <View style={styles.note}>
            <Ionicons name="lock-closed" size={13} color={palette.textFaint} />
            <Txt variant="caption" faint style={{ marginLeft: 6, flex: 1 }}>
              Rate-limited to protect against SMS fraud. Standard message rates apply.
            </Txt>
          </View>
        </Animated.View>

        <View style={styles.footer}>
          <Button
            label="Send code"
            iconRight="arrow-forward"
            disabled={!valid}
            onPress={() => router.push(`/onboarding/verify?phone=${digits}`)}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { flex: 1, marginTop: space.lg },
  title: { letterSpacing: -0.5 },
  sub: { marginTop: space.md, maxWidth: 340 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: space.xxl,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.borderHi,
    borderRadius: radius.lg,
    paddingHorizontal: space.base,
    height: 64,
  },
  cc: { flexDirection: 'row', alignItems: 'center' },
  divider: { width: 1, height: 28, backgroundColor: palette.border, marginHorizontal: space.base },
  input: { flex: 1, color: palette.text, ...type.h3, height: '100%' },
  note: { flexDirection: 'row', alignItems: 'center', marginTop: space.base, paddingHorizontal: space.xs },
  footer: { paddingBottom: space.base },
});
