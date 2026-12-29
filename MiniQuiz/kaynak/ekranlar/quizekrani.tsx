import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, BackHandler, ScrollView, StyleSheet, Text, View } from 'react-native';

import { NeonButton } from '../bilesenler/neonbuton';
import { ConfirmDialog } from '../bilesenler/onaypenceresi';
import { OptionButton } from '../bilesenler/secenekbutonu';
import { QuestionCard } from '../bilesenler/sorukarti';
import { QuizHeader } from '../bilesenler/ustbilgi';
import { QUESTION_TIME_SECONDS } from '../sabitler/ayarlar';
import { colors } from '../sabitler/tema';
import { useCountdown } from '../kancalar/gerisayim';
import { OptionStatus, Question, QuizResult } from '../tipler/quiz';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuizScreenProps {
  questions: Question[];
  onFinish: (result: QuizResult) => void;
  onExit: () => void;
}

export function QuizScreen({ questions, onFinish, onExit }: QuizScreenProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [exitPromptOpen, setExitPromptOpen] = useState(false);
  const [appActive, setAppActive] = useState(true);

  const current = questions[index];
  const isLast = index === questions.length - 1;
  // şık seçildiyse ya da süre dolduysa soru kilitli
  const locked = selected !== null || timedOut;

  // State render'dan sonra güncellendiği için aynı karede gelen ikinci olayı
  // (süre dolarken dokunma, butona çift basma) bu ref ile engelliyoruz
  const answeredRef = useRef(false);

  const handleTimeout = useCallback(() => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    setTimedOut(true);
    setWrongCount((c) => c + 1);
  }, []);

  // çıkış penceresi açıkken ya da uygulama arka plandayken süre akmasın
  const { remaining, reset } = useCountdown(
    QUESTION_TIME_SECONDS,
    !locked && !exitPromptOpen && appActive,
    handleTimeout,
  );

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => setAppActive(state === 'active'));
    return () => sub.remove();
  }, []);

  // Android geri tuşu direkt çıkmasın, önce onay sorsun
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setExitPromptOpen(true);
      return true;
    });
    return () => sub.remove();
  }, []);

  const handleSelect = (optionIndex: number) => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    setSelected(optionIndex);
    if (optionIndex === current.correctAnswer) {
      setScore((s) => s + current.points);
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (!answeredRef.current) return;
    answeredRef.current = false;

    if (isLast) {
      onFinish({
        score,
        maxScore: questions.reduce((sum, q) => sum + q.points, 0),
        correctCount,
        wrongCount,
        totalQuestions: questions.length,
      });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setTimedOut(false);
    reset();
  };

  const statusFor = (optionIndex: number): OptionStatus => {
    if (!locked) return 'idle';
    if (optionIndex === current.correctAnswer) return 'correct';
    if (optionIndex === selected) return 'wrong';
    return 'dimmed';
  };

  const isCorrect = selected === current.correctAnswer;

  return (
    <View style={styles.root}>
      <QuizHeader
        current={index + 1}
        total={questions.length}
        score={score}
        remaining={remaining}
        duration={QUESTION_TIME_SECONDS}
        onExit={() => setExitPromptOpen(true)}
      />

      {/* key değişince ScrollView baştan oluşuyor, yeni soru en üstten açılıyor */}
      <ScrollView
        key={current.id}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <QuestionCard question={current.question} code={current.code} points={current.points} />

        <View style={styles.options}>
          {current.options.map((option, i) => (
            <OptionButton
              key={`${current.id}-${i}`}
              letter={LETTERS[i]}
              text={option}
              mono={current.code !== undefined}
              status={statusFor(i)}
              selected={i === selected}
              disabled={locked}
              onPress={() => handleSelect(i)}
            />
          ))}
        </View>

        <View style={styles.feedbackSlot}>
          {timedOut && <Text style={[styles.feedback, { color: colors.amber }]}>⏱ SÜRE DOLDU!</Text>}
          {selected !== null && isCorrect && (
            <Text style={[styles.feedback, { color: colors.green }]}>DOĞRU! +{current.points} PUAN</Text>
          )}
          {selected !== null && !isCorrect && (
            <Text style={[styles.feedback, { color: colors.pink }]}>YANLIŞ CEVAP</Text>
          )}
        </View>
      </ScrollView>

      <NeonButton
        label={isLast ? 'SONUÇLARI GÖR' : 'SONRAKİ SORU'}
        icon={isLast ? 'trophy' : 'arrow-forward'}
        onPress={handleNext}
        disabled={!locked}
        color={colors.green}
      />

      <ConfirmDialog
        visible={exitPromptOpen}
        title="ÇIKIŞ"
        message="Quizden çıkmak istiyor musun? Bu turdaki ilerlemen kaydedilmeyecek."
        cancelLabel="DEVAM ET"
        confirmLabel="ÇIK"
        onCancel={() => setExitPromptOpen(false)}
        onConfirm={onExit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20, gap: 16 },
  scroll: { flex: 1 },
  scrollContent: { paddingTop: 18, gap: 18 },
  options: { gap: 12 },
  feedbackSlot: { minHeight: 26, alignItems: 'center', justifyContent: 'center' },
  feedback: { fontSize: 16, fontWeight: '900', letterSpacing: 2 },
});
