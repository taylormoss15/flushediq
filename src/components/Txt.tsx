import { Text as RNText, type TextProps as RNTextProps, StyleSheet } from 'react-native';

import { palette, type } from '@/theme';

type Variant = keyof typeof type;

interface Props extends RNTextProps {
  variant?: Variant;
  color?: string;
  dim?: boolean;
  faint?: boolean;
  center?: boolean;
  brand?: boolean;
}

/** The single text primitive. Everything on screen goes through here so the
 * type ramp and font families stay consistent. */
export function Txt({
  variant = 'body',
  color,
  dim,
  faint,
  center,
  brand,
  style,
  ...rest
}: Props) {
  const resolved =
    color ??
    (brand ? palette.brand : dim ? palette.textDim : faint ? palette.textFaint : palette.text);
  return (
    <RNText
      {...rest}
      style={[type[variant], { color: resolved }, center && styles.center, style]}
    />
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
});
