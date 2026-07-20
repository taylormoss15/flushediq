import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, space } from '@/theme';

interface Props {
  children: ReactNode;
  scroll?: boolean;
  /** Pad for the top safe-area inset. */
  edgeTop?: boolean;
  /** Pad for the bottom safe-area inset (off when a tab bar handles it). */
  edgeBottom?: boolean;
  /** Ambient brand glow bleeding down from the top — the app's signature. */
  glow?: boolean;
  contentStyle?: ViewStyle;
  pad?: boolean;
}

export function Screen({
  children,
  scroll,
  edgeTop = true,
  edgeBottom = false,
  glow = false,
  contentStyle,
  pad = true,
}: Props) {
  const insets = useSafeAreaInsets();
  const padding: ViewStyle = {
    paddingTop: edgeTop ? insets.top : 0,
    paddingBottom: edgeBottom ? insets.bottom : 0,
    paddingHorizontal: pad ? space.lg : 0,
  };

  const body = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[padding, { paddingBottom: (edgeBottom ? insets.bottom : 0) + space.xxl }, contentStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, padding, contentStyle]}>{children}</View>
  );

  return (
    <View style={styles.root}>
      {glow && (
        <LinearGradient
          colors={[palette.brandGlow, 'transparent']}
          style={styles.glow}
          pointerEvents="none"
        />
      )}
      {body}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.bg },
  flex: { flex: 1 },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 320,
  },
});
