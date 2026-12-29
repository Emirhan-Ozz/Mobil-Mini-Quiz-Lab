import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../sabitler/tema';
import { ExitButton } from './cikisbutonu';
import { ProgressBar } from './ilerlemecubugu';
import { TimerRing } from './sayachalkasi';

interface QuizHeaderProps {
  current: number; // 1'den başlıyor
  total: number;
  score: number;
  remaining: number;
  duration: number;
  onExit: () => void;
}

export function QuizHeader({ current, total, score, remaining, duration, onExit }: QuizHeaderProps) {
  const percent = (current / total) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <ExitButton onPress={onExit} />
        <View style={styles.info}>
          <Text style={styles.counter}>
            SORU <Text style={styles.counterStrong}>{current}</Text>
            <Text style={styles.counterMuted}> / {total}</Text>
          </Text>
          <Text style={styles.score}>
            Puan: <Text style={styles.scoreValue}>{score}</Text>
          </Text>
        </View>
        <TimerRing remaining={remaining} duration={duration} />
      </View>
      <ProgressBar percent={percent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  info: { flex: 1 },
  counter: { color: colors.text, fontSize: 16, fontWeight: '600', letterSpacing: 1.5 },
  counterStrong: { fontWeight: '800', color: colors.cyan },
  counterMuted: { color: colors.textMuted },
  score: { color: colors.text, fontSize: 15, marginTop: 4, fontWeight: '600' },
  scoreValue: { color: colors.green, fontWeight: '800' },
});
