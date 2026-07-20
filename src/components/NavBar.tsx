import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { palette, radius, space } from '@/theme';
import { Txt } from './Txt';

interface Props {
  title?: string;
  onClose?: () => void;
  closeIcon?: keyof typeof Ionicons.glyphMap;
  right?: React.ReactNode;
}

/** Lightweight header for stack / modal screens. */
export function NavBar({ title, onClose, closeIcon = 'chevron-down', right }: Props) {
  const router = useRouter();
  const handle = onClose ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)')));

  return (
    <View style={styles.row}>
      <Pressable onPress={handle} style={styles.btn} hitSlop={10}>
        <Ionicons name={closeIcon} size={22} color={palette.text} />
      </Pressable>
      {title ? (
        <Txt variant="title" numberOfLines={1} style={styles.title}>
          {title}
        </Txt>
      ) : (
        <View style={styles.title} />
      )}
      <View style={styles.right}>{right ?? <View style={styles.btn} />}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: space.sm,
    marginBottom: space.sm,
  },
  btn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: palette.surfaceHi,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, textAlign: 'center' },
  right: { minWidth: 40, alignItems: 'flex-end' },
});
