import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../sabitler/tema';
import { HudFrame } from './hudcerceve';

export function ExitButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Quizden çık"
      style={({ pressed }) => pressed && styles.pressed}
    >
      <HudFrame color={colors.pink} cut={8} style={styles.frame}>
        <Ionicons name="close" size={22} color={colors.pink} />
      </HudFrame>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
});
