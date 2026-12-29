import React, { useRef, useState } from 'react';
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { HudBackground } from './kaynak/bilesenler/hudarkaplan';
import { QUESTIONS_PER_QUIZ } from './kaynak/sabitler/ayarlar';
import { questions } from './kaynak/veri/sorular';
import { createQuestionDeck } from './kaynak/yardimcilar/sorudestesi';
import { QuizScreen } from './kaynak/ekranlar/quizekrani';
import { ResultScreen } from './kaynak/ekranlar/sonucekrani';
import { StartScreen } from './kaynak/ekranlar/baslangicekrani';
import { Question, QuizResult, Screen } from './kaynak/tipler/quiz';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [result, setResult] = useState<QuizResult | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [drawQuestions] = useState(() => createQuestionDeck(questions));

  // butona çift basılınca desteden iki kez soru çekilmesin
  const inQuizRef = useRef(false);

  // QuizScreen sonuç/başlangıç ekranına geçince unmount oluyor,
  // tekrar açıldığında bütün state'i sıfırdan başlıyor
  const startQuiz = () => {
    if (inQuizRef.current) return;
    inQuizRef.current = true;
    setQuizQuestions(drawQuestions(QUESTIONS_PER_QUIZ));
    setResult(null);
    setScreen('quiz');
  };

  const finishQuiz = (r: QuizResult) => {
    inQuizRef.current = false;
    setResult(r);
    setScreen('result');
  };

  const goHome = () => {
    inQuizRef.current = false;
    setScreen('start');
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <HudBackground>
        <SafeAreaView style={styles.safe}>
          {screen === 'start' && <StartScreen questionCount={QUESTIONS_PER_QUIZ} onStart={startQuiz} />}
          {screen === 'quiz' && <QuizScreen questions={quizQuestions} onFinish={finishQuiz} onExit={goHome} />}
          {screen === 'result' && result && (
            <ResultScreen result={result} onRestart={startQuiz} onHome={goHome} />
          )}
        </SafeAreaView>
      </HudBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
