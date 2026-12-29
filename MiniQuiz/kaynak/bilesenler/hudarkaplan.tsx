import React, { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Line } from 'react-native-svg';

import { colors } from '../sabitler/tema';

export function HudBackground({ children }: { children: ReactNode }) {
  const { width, height } = useWindowDimensions();
  const gridLines = Array.from({ length: Math.ceil(height / 48) }, (_, k) => k * 48);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[colors.bgTop, colors.bgMid, colors.bgBottom]}
        style={StyleSheet.absoluteFill}
      />
      <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
        {gridLines.map((y) => (
          <Line key={y} x1={0} y1={y} x2={width} y2={y} stroke={colors.cyan} strokeOpacity={0.04} />
        ))}
        <Circle cx={40} cy={70} r={70} stroke={colors.cyan} strokeOpacity={0.08} strokeWidth={14} fill="none" />
        <Circle cx={40} cy={70} r={40} stroke={colors.cyan} strokeOpacity={0.06} strokeWidth={6} fill="none" />
        <Circle cx={width - 20} cy={height - 90} r={110} stroke={colors.blue} strokeOpacity={0.07} strokeWidth={2} fill="none" />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bgTop },
});
