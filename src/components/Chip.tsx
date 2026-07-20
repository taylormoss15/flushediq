import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { palette, radius, space } from '@/theme';
import { Txt } from './Txt';

interface Props {
  label: string;
  color?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  solid?: boolean;
}

/** Small status pill — score bands, "FREE"/"PRO", tier names. */
export function Chip({ label, color = palette.brand, icon, solid }: Props) {
  return (
    <View
      style={[
        styles.chip,
        solid
          ? { backgroundColor: color }
          : { backgroundColor: color + '1F', borderColor: color + '3D', borderWidth: 1 },
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={12}
          color={solid ? palette.textInverse : color}
          style={styles.icon}
        />
      )}
      <Txt variant="caption" color={solid ? palette.textInverse : color} style={styles.label}>
        {label}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: space.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  icon: { marginRight: 4 },
  label: { textTransform: 'uppercase', letterSpacing: 0.6 },
});
