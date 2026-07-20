import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, radius, space } from '@/theme';
import { Txt } from './Txt';

const ICONS: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  index: ['speedometer', 'speedometer-outline'],
  basics: ['book', 'book-outline'],
  train: ['barbell', 'barbell-outline'],
  clubhouse: ['people', 'people-outline'],
  profile: ['person', 'person-outline'],
};

const LABELS: Record<string, string> = {
  index: 'Swing IQ',
  basics: 'Basics',
  train: 'Train',
  clubhouse: 'Clubhouse',
  profile: 'Profile',
};

/** Minimal shape of the props expo-router hands a custom tabBar — typed
 * locally to avoid depending on the vendored react-navigation deep path. */
interface TabBarProps {
  state: { index: number; routes: { key: string; name: string }[] };
  navigation: {
    emit: (e: { type: 'tabPress'; target: string; canPreventDefault: true }) => { defaultPrevented: boolean };
    navigate: (name: string) => void;
  };
}

export function TabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, space.md) }]}>
      <BlurView intensity={Platform.OS === 'ios' ? 40 : 24} tint="dark" style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const [on, off] = ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          const color = focused ? palette.brand : palette.textFaint;

          const onPress = () => {
            Haptics.selectionAsync().catch(() => {});
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <Pressable key={route.key} onPress={onPress} style={styles.item} hitSlop={6}>
              <Ionicons name={focused ? on : off} size={23} color={color} />
              <Txt variant="caption" color={color} style={styles.label}>
                {LABELS[route.name] ?? route.name}
              </Txt>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: space.base,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    borderRadius: radius.xl,
    overflow: 'hidden',
    paddingVertical: space.md,
    paddingHorizontal: space.sm,
    borderWidth: 1,
    borderColor: palette.borderHi,
    backgroundColor: 'rgba(18,26,22,0.82)',
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { fontSize: 10.5 },
});
