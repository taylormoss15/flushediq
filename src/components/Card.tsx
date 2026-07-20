import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { palette, radius, shadow, space } from '@/theme';

interface Props {
  children: ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  elevated?: boolean;
  tone?: 'default' | 'top';
}

export function Card({ children, style, padded = true, elevated, tone = 'default' }: Props) {
  return (
    <View
      style={[
        styles.card,
        tone === 'top' && styles.top,
        padded && styles.padded,
        elevated && shadow.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.border,
  },
  top: { backgroundColor: palette.surfaceHi },
  padded: { padding: space.lg },
});
