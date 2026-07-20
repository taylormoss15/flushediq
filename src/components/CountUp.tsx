import { useEffect, useRef, useState } from 'react';
import { type TextStyle } from 'react-native';

import { Txt } from './Txt';

interface Props {
  value: number;
  duration?: number;
  delay?: number;
  style?: TextStyle;
  color?: string;
  suffix?: string;
}

/** Eased count-up for hero numbers. Plain JS timer — reliable across platforms. */
export function CountUp({ value, duration = 1100, delay = 150, style, color, suffix }: Props) {
  const [display, setDisplay] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    let start: number | null = null;
    const from = 0;
    const timeout = setTimeout(() => {
      const tick = (t: number) => {
        if (start === null) start = t;
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        setDisplay(Math.round(from + (value - from) * eased));
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [value, duration, delay]);

  return (
    <Txt style={style} color={color} allowFontScaling={false}>
      {display}
      {suffix ?? ''}
    </Txt>
  );
}
