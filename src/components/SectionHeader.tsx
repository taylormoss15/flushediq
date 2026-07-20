import { Pressable, StyleSheet, View } from 'react-native';

import { palette, space } from '@/theme';
import { Txt } from './Txt';

interface Props {
  title: string;
  action?: string;
  onAction?: () => void;
  style?: object;
}

export function SectionHeader({ title, action, onAction, style }: Props) {
  return (
    <View style={[styles.row, style]}>
      <Txt variant="label" dim style={styles.title}>
        {title.toUpperCase()}
      </Txt>
      {action && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Txt variant="smallMed" brand>
            {action}
          </Txt>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.md,
  },
  title: { color: palette.textDim },
});
