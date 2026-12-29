import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../sabitler/tema';
import { HudFrame } from './hudcerceve';

interface NeonButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function NeonButton({ label, onPress, disabled = false, color = colors.cyan, icon }: NeonButtonProps) {
  const tint = disabled ? colors.textMuted : color;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [disabled && styles.disabled, pressed && !disabled && styles.pressed]}
    >
      <HudFrame color={tint} fill={disabled ? colors.panel : colors.panelStrong} cut={14} strokeWidth={2.5} style={styles.frame}>
        <Text style={[styles.label, { color: tint }]}>{label}</Text>
        {icon && <Ionicons name={icon} size={20} color={tint} />}
      </HudFrame>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 24,
  },
  label: { fontSize: 17, fontWeight: '900', letterSpacing: 2.5 },
  disabled: { opacity: 0.5 },
  pressed: { transform: [{ scale: 0.97 }] },
});
