import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { palette, radius, scoreColor, scoreLabel, space } from '@/theme';
import type { PillarKey } from '@/lib/scoring';
import { pillarMeta } from '@/lib/scoring';
import { ProgressBar } from './ProgressBar';
import { Txt } from './Txt';

interface Props {
  pillar: PillarKey;
  value: number;
  weak?: boolean;
  lowConfidence?: boolean;
  onPress?: () => void;
  delay?: number;
}

export function PillarRow({ pillar, value, weak, lowConfidence, onPress, delay = 0 }: Props) {
  const meta = pillarMeta(pillar);
  const color = scoreColor(value);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, weak && styles.weak, pressed && onPress && styles.pressed]}
    >
      <View style={styles.head}>
        <View style={styles.labelWrap}>
          <Txt variant="title">{meta.label}</Txt>
          {weak && (
            <View style={styles.weakTag}>
              <Ionicons name="alert-circle" size={12} color={palette.weak} />
              <Txt variant="caption" color={palette.weak} style={styles.weakTxt}>
                WEAK LINK
              </Txt>
            </View>
          )}
          {lowConfidence && (
            <Ionicons name="help-circle-outline" size={15} color={palette.textFaint} style={{ marginLeft: 6 }} />
          )}
        </View>
        <View style={styles.valueWrap}>
          <Txt variant="h3" color={color}>
            {value}
          </Txt>
          <Txt variant="caption" faint style={styles.outOf}>
            /100
          </Txt>
        </View>
      </View>
      <ProgressBar value={value / 100} color={color} delay={delay} />
      <View style={styles.foot}>
        <Txt variant="caption" color={color}>
          {lowConfidence ? 'Low confidence — flagged' : scoreLabel(value)}
        </Txt>
        {onPress && <Ionicons name="chevron-forward" size={14} color={palette.textFaint} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: space.md,
    paddingHorizontal: space.base,
    borderRadius: radius.md,
  },
  weak: {
    backgroundColor: palette.weak + '12',
    borderWidth: 1,
    borderColor: palette.weak + '30',
  },
  pressed: { opacity: 0.7 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: space.sm },
  labelWrap: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  weakTag: { flexDirection: 'row', alignItems: 'center', marginLeft: space.sm },
  weakTxt: { marginLeft: 3, letterSpacing: 0.6 },
  valueWrap: { flexDirection: 'row', alignItems: 'baseline' },
  outOf: { marginLeft: 2 },
  foot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: space.sm },
});
