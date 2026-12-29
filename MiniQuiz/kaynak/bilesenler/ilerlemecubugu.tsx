import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors } from '../sabitler/tema';

// percent: 0-100 arası
export function ProgressBar({ percent }: { percent: number }) {
  const rounded = Math.round(percent);

  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: rounded }}>
      <LinearGradient
        colors={[colors.blue, colors.cyan]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.fill, { width: `${percent}%` }]}
      />
      <Text style={styles.label}>%{rounded}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.track,
    borderWidth: 1,
    borderColor: colors.cyanSoft,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 11,
  },
  label: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 1,
  },
});
