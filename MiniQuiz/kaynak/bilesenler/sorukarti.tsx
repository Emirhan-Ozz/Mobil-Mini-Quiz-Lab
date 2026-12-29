import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts } from '../sabitler/tema';
import { HudFrame } from './hudcerceve';

// bu puandan fazlası zor soru sayılıyor
const NORMAL_POINTS = 100;

interface QuestionCardProps {
  question: string;
  code?: string;
  points: number;
}

export function QuestionCard({ question, code, points }: QuestionCardProps) {
  const hard = points > NORMAL_POINTS;
  const accent = hard ? colors.pink : colors.amber;

  return (
    <HudFrame accent cut={18} fill={colors.panelStrong} style={styles.frame}>
      <View style={[styles.badge, { borderColor: accent }]}>
        <Ionicons name="star" size={15} color={accent} importantForAccessibility="no" />
        <Text style={[styles.badgeText, { color: accent }]}>
          +{points} PUAN{hard ? ' · ZOR' : ''}
        </Text>
      </View>
      <Text style={styles.question}>{question}</Text>
      {code ? (
        <View style={styles.codeBox}>
          <Text style={styles.code}>{code}</Text>
        </View>
      ) : null}
    </HudFrame>
  );
}

const styles = StyleSheet.create({
  frame: { paddingHorizontal: 20, paddingTop: 30, paddingBottom: 20, gap: 14 },
  badge: {
    position: 'absolute',
    top: -15,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.bgMid,
    borderWidth: 1.5,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontFamily: fonts.mono, fontSize: 14, fontWeight: '800', letterSpacing: 1 },
  question: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 26,
  },
  codeBox: {
    backgroundColor: 'rgba(2, 8, 23, 0.75)',
    borderLeftWidth: 3,
    borderLeftColor: colors.cyan,
    borderRadius: 6,
    padding: 12,
  },
  code: { color: '#A5F3FC', fontFamily: fonts.mono, fontSize: 14, lineHeight: 20 },
});
