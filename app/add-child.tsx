import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button, Card, NavBar, Screen, Txt } from '@/components';
import { palette, radius, space, type } from '@/theme';
import { useApp } from '@/store/app';

const LEVELS: { label: string; desc: string; skill: number }[] = [
  { label: 'Brand new', desc: 'First swings ever', skill: 0.32 },
  { label: 'Getting into it', desc: 'Been to the range a few times', skill: 0.5 },
  { label: 'Plays regularly', desc: 'Comfortable making contact', skill: 0.66 },
];

export default function AddChild() {
  const router = useRouter();
  const addChild = useApp((s) => s.addChild);
  const setActive = useApp((s) => s.setActiveProfile);
  const [name, setName] = useState('');
  const [level, setLevel] = useState(1);

  const save = () => {
    if (!name.trim()) return;
    const id = addChild(name.trim(), LEVELS[level].skill);
    setActive(id);
    router.replace('/(tabs)');
  };

  return (
    <Screen glow>
      <NavBar title="Add a child" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <Animated.View entering={FadeInDown.duration(420)} style={styles.body}>
          <View style={styles.avatar}>
            <Ionicons name="happy-outline" size={30} color={palette.textInverse} />
          </View>
          <Txt variant="body" dim center style={styles.intro}>
            They get their own scores, Swing IQ and tier — and you see every bit of
            their progress.
          </Txt>

          <Txt variant="label" dim style={styles.label}>
            THEIR NAME
          </Txt>
          <TextInput
            value={name}
            onChangeText={setName}
            autoFocus
            placeholder="e.g. Charlie"
            placeholderTextColor={palette.textFaint}
            style={styles.input}
            maxLength={24}
          />

          <Txt variant="label" dim style={styles.label}>
            HOW MUCH HAVE THEY PLAYED?
          </Txt>
          <View style={{ gap: space.sm }}>
            {LEVELS.map((l, i) => (
              <Pressable key={l.label} onPress={() => setLevel(i)}>
                <Card style={StyleSheet.flatten([styles.level, level === i && styles.levelOn])}>
                  <View style={{ flex: 1 }}>
                    <Txt variant="title">{l.label}</Txt>
                    <Txt variant="caption" faint style={{ marginTop: 1 }}>
                      {l.desc}
                    </Txt>
                  </View>
                  <Ionicons
                    name={level === i ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color={level === i ? palette.brand : palette.textFaint}
                  />
                </Card>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        <View style={styles.footer}>
          <Button label="Create profile" icon="checkmark" disabled={!name.trim()} onPress={save} />
          <View style={styles.coppa}>
            <Ionicons name="shield-checkmark-outline" size={13} color={palette.textFaint} />
            <Txt variant="caption" faint style={{ marginLeft: 6, flex: 1 }}>
              You own and control this profile. We never behaviorally ad-track minors.
            </Txt>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: { flex: 1 },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#A78BFA',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: space.sm,
  },
  intro: { marginTop: space.base, maxWidth: 320, alignSelf: 'center' },
  label: { marginTop: space.xl, marginBottom: space.sm },
  input: {
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.borderHi,
    borderRadius: radius.lg,
    paddingHorizontal: space.base,
    height: 56,
    color: palette.text,
    ...type.title,
  },
  level: { flexDirection: 'row', alignItems: 'center' },
  levelOn: { borderColor: palette.brand },
  footer: { paddingBottom: space.base },
  coppa: { flexDirection: 'row', alignItems: 'center', marginTop: space.base, paddingHorizontal: space.xs },
});
