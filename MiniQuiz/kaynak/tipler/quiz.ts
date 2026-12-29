export interface Question {
  id: number;
  question: string;
  code?: string; // varsa kartta kod bloğu olarak gösteriliyor
  options: [string, string, string, string];
  correctAnswer: 0 | 1 | 2 | 3; // options içindeki index
  points: number;
}

export type OptionStatus = 'idle' | 'correct' | 'wrong' | 'dimmed';

export interface QuizResult {
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
}

export type Screen = 'start' | 'quiz' | 'result';
