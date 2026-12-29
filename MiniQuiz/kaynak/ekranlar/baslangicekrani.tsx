import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { HudFrame } from '../bilesenler/hudcerceve';
import { NeonButton } from '../bilesenler/neonbuton';
import { QUESTION_TIME_SECONDS } from '../sabitler/ayarlar';
import { colors } from '../sabitler/tema';

interface StartScreenProps {
  questionCount: number;
  onStart: () => void;
}

export function StartScreen({ questionCount, onStart }: StartScreenProps) {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Ionicons name="logo-python" size={56} color={colors.cyan} />
        <HudFrame accent cut={20} strokeWidth={3} fill={colors.panelStrong} style={styles.titleFrame}>
          <Text style={styles.title}>PYTHON</Text>
          <Text style={styles.titleSub}>QUIZ</Text>
        </HudFrame>
        <Text style={styles.info}>
          {questionCount} soru · soru başına {QUESTION_TIME_SECONDS} sn
        </Text>
      </View>

      <View style={styles.rules}>
        <Rule icon="checkmark-circle" color={colors.green} text="Doğru cevap puan kazandırır" />
        <Rule icon="close-circle" color={colors.pink} text="Yanlış cevapta doğru şık gösterilir" />
        <Rule icon="timer" color={colors.amber} text="Süre dolarsa soru yanlış sayılır" />
      </View>

      <NeonButton label="BAŞLA" icon="play" onPress={onStart} />
    </View>
  );
}

function Rule({ icon, color, text }: { icon: keyof typeof Ionicons.glyphMap; color: string; text: string }) {
  return (
    <View style={styles.rule}>
      <Ionicons name={icon} size={20} color={color} />
      <Text style={styles.ruleText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 24, justifyContent: 'space-between' },
  top: { alignItems: 'center', gap: 20, marginTop: 40 },
  titleFrame: { paddingVertical: 26, paddingHorizontal: 44, alignItems: 'center' },
  title: { color: colors.cyan, fontSize: 40, fontWeight: '900', letterSpacing: 6 },
  titleSub: { color: colors.text, fontSize: 22, fontWeight: '800', letterSpacing: 12, marginTop: 2 },
  info: { color: colors.textMuted, fontSize: 15, letterSpacing: 1 },
  rules: { gap: 14 },
  rule: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  ruleText: { color: colors.text, fontSize: 15, flex: 1 },
});
