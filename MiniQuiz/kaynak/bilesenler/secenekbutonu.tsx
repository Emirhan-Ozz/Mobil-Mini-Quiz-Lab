import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts } from '../sabitler/tema';
import { OptionStatus } from '../tipler/quiz';
import { HudFrame } from './hudcerceve';

interface OptionButtonProps {
  letter: string;
  text: string;
  mono: boolean; // kod sorularında şıklar da kod gibi görünsün
  status: OptionStatus;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}

const statusStyle: Record<OptionStatus, { stroke: string; fill: string; opacity: number }> = {
  idle: { stroke: colors.cyan, fill: colors.panel, opacity: 1 },
  correct: { stroke: colors.green, fill: colors.greenSoft, opacity: 1 },
  wrong: { stroke: colors.pink, fill: colors.pinkSoft, opacity: 1 },
  dimmed: { stroke: colors.textMuted, fill: colors.panel, opacity: 0.45 },
};

export function OptionButton({ letter, text, mono, status, selected, disabled, onPress }: OptionButtonProps) {
  const s = statusStyle[status];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      style={({ pressed }) => [{ opacity: s.opacity }, pressed && !disabled && styles.pressed]}
    >
      <HudFrame color={s.stroke} fill={s.fill} cut={10} style={styles.frame}>
        <View style={[styles.letterBox, { borderColor: s.stroke }]}>
          <Text style={[styles.letter, { color: s.stroke }]}>{letter}</Text>
        </View>
        <Text style={[styles.text, mono && styles.mono]}>{text}</Text>
        {status === 'correct' && <Ionicons name="checkmark-circle" size={26} color={colors.green} />}
        {status === 'wrong' && <Ionicons name="close-circle" size={26} color={colors.pink} />}
      </HudFrame>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 12,
  },
  pressed: { transform: [{ scale: 0.98 }] },
  letterBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(2, 8, 23, 0.6)',
  },
  letter: { fontSize: 15, fontWeight: '800' },
  text: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '600' },
  mono: { fontFamily: fonts.mono },
});
