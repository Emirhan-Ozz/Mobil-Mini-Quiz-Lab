import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '../sabitler/tema';

const SIZE = 52;
const STROKE = 4;
const R = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * R;

export function TimerRing({ remaining, duration }: { remaining: number; duration: number }) {
  // son üçte birde kırmızıya dönüyor
  const color = remaining <= Math.ceil(duration / 3) ? colors.pink : colors.amber;

  return (
    <View style={styles.box} accessibilityLabel={`Kalan süre ${remaining} saniye`}>
      <Svg width={SIZE} height={SIZE}>
        <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={colors.track} strokeWidth={STROKE} fill="none" />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          stroke={color}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - remaining / duration)}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text style={[styles.text, { color }]}>{remaining}s</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: SIZE, height: SIZE },
  center: { alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 15, fontWeight: '800' },
});
