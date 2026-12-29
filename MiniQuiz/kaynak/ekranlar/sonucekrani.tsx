import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { HudFrame } from '../bilesenler/hudcerceve';
import { NeonButton } from '../bilesenler/neonbuton';
import { ProgressBar } from '../bilesenler/ilerlemecubugu';
import { WIN_THRESHOLD_PERCENT } from '../sabitler/ayarlar';
import { colors } from '../sabitler/tema';
import { QuizResult } from '../tipler/quiz';

interface ResultScreenProps {
  result: QuizResult;
  onRestart: () => void;
  onHome: () => void;
}

export function ResultScreen({ result, onRestart, onHome }: ResultScreenProps) {
  const { score, maxScore, correctCount, wrongCount, totalQuestions } = result;
  const successPercent = Math.round((correctCount / totalQuestions) * 100);
  const won = successPercent >= WIN_THRESHOLD_PERCENT;
  const accent = won ? colors.green : colors.pink;

  return (
    <View style={styles.root}>
      <HudFrame accent color={accent} cut={20} strokeWidth={3} fill={colors.panelStrong} style={styles.titleFrame}>
        <Text style={[styles.title, { color: accent }]}>{won ? 'KAZANDIN!' : 'KAYBETTİN'}</Text>
      </HudFrame>

      <HudFrame cut={16} style={styles.stats}>
        <View style={styles.row}>
          <Stat label="DOĞRU" value={correctCount} color={colors.green} />
          <Stat label="YANLIŞ" value={wrongCount} color={colors.pink} />
          <Stat label="BAŞARI" value={`%${successPercent}`} color={colors.cyan} />
        </View>

        <ProgressBar percent={successPercent} />

        <View>
          <Text style={styles.scoreLabel}>TOPLAM PUAN</Text>
          <Text style={styles.scoreValue}>
            {score}
            <Text style={styles.scoreMax}> / {maxScore}</Text>
          </Text>
        </View>
      </HudFrame>

      <View style={styles.buttons}>
        <NeonButton label="TEKRAR ÇÖZ" icon="refresh" color={colors.green} onPress={onRestart} />
        <NeonButton label="ANA MENÜ" icon="home" onPress={onHome} />
      </View>
    </View>
  );
}

function Stat({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 24, justifyContent: 'space-between' },
  titleFrame: { marginTop: 40, paddingVertical: 26, alignItems: 'center' },
  title: { fontSize: 34, fontWeight: '900', letterSpacing: 4 },
  stats: { padding: 22, gap: 18, alignItems: 'stretch' },
  scoreLabel: { color: colors.textMuted, fontSize: 13, fontWeight: '700', letterSpacing: 3, textAlign: 'center' },
  scoreValue: { color: colors.amber, fontSize: 48, fontWeight: '900', textAlign: 'center' },
  scoreMax: { color: colors.textMuted, fontSize: 20, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center', gap: 4 },
  statValue: { fontSize: 28, fontWeight: '900' },
  statLabel: { color: colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  buttons: { gap: 14 },
});
