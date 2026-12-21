import type { QuizQuestion } from '../../types/academy.ts';
import { QUIZ_QUESTIONS_A } from './questionsA.ts';
import { QUIZ_QUESTIONS_B } from './questionsB.ts';
import { QUIZ_QUESTIONS_C } from './questionsC.ts';

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZ_QUESTIONS_A,
  ...QUIZ_QUESTIONS_B,
  ...QUIZ_QUESTIONS_C,
];

export function getQuestionsByDevice(deviceId: string): QuizQuestion[] {
  return ALL_QUIZ_QUESTIONS.filter((q) => q.deviceId === deviceId);
}
