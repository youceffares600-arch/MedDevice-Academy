export type Language = 'fr' | 'ar' | 'en';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export type DeviceCategory =
  | 'imaging'
  | 'cardiology'
  | 'life-support'
  | 'diagnostics'
  | 'laboratory-surgery';

export type DeviceType = 'diagnostic' | 'monitoring' | 'therapeutic' | 'support';

export type SimulatorId =
  | 'ecg'
  | 'ultrasound'
  | 'monitor'
  | 'defibrillator'
  | 'infusion';

export type ChallengeId =
  | 'ecg-components'
  | 'device-matching'
  | 'sensor-principles'
  | 'safety-audit'
  | 'biomed-calculations';

export interface DeviceComponentItem {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  spec?: LocalizedText;
  hotspotX: number; // percentage 0-100 in diagram
  hotspotY: number; // percentage 0-100 in diagram
}

export interface WorkflowStep {
  step: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface DeviceLesson {
  id: string;
  order: number;
  code: string;
  category: DeviceCategory;
  deviceType: DeviceType;
  difficulty: 'easy' | 'medium' | 'hard';
  durationMinutes: number;
  standardRef: string;
  title: LocalizedText;
  shortTagline: LocalizedText;
  imageUrl?: string; // URL string from /src/assets/images/...
  diagramKind:
    | 'ecg'
    | 'ultrasound'
    | 'mri'
    | 'ct'
    | 'xray'
    | 'monitor'
    | 'defibrillator'
    | 'ventilator'
    | 'infusion'
    | 'nibp'
    | 'spo2'
    | 'hemodialysis'
    | 'laboratory'
    | 'surgical';
  definition: LocalizedText;
  operatingPrinciple: LocalizedText;
  formula?: {
    expression: string;
    caption: LocalizedText;
  };
  components: DeviceComponentItem[];
  steps: WorkflowStep[];
  applications: LocalizedText[];
  advantages: LocalizedText[];
  limitations: LocalizedText[];
  safetyPrecautions: LocalizedText[];
  maintenance: {
    preventive: LocalizedText[];
    corrective: LocalizedText[];
    interval: LocalizedText;
  };
  summary: LocalizedText;
}

export type QuestionKind = 'mcq' | 'tf';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  deviceId: string;
  kind: QuestionKind;
  difficulty: DifficultyLevel;
  question: LocalizedText;
  options: LocalizedText[]; // 4 items for mcq, 2 items [Vrai/صحيح/True, Faux/خطأ/False] for tf
  correctIndex: number;
  explanation: LocalizedText;
}

export interface PublicQuizQuestion {
  id: string;
  deviceId: string;
  kind: QuestionKind;
  difficulty: DifficultyLevel;
  question: LocalizedText;
  options: LocalizedText[];
  optionOrder: number[]; // maps displayed option index -> original question option index
}

export interface QuizSubmissionAnswer {
  questionId: string;
  selectedIndex: number; // displayed index OR original index when optionOrder is supplied
  optionOrder?: number[];
}

export interface QuizQuestionCorrection {
  questionId: string;
  question: LocalizedText;
  kind: QuestionKind;
  difficulty: DifficultyLevel;
  options: LocalizedText[];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: LocalizedText;
}

export interface QuizAttemptResult {
  id: string;
  deviceId: string;
  submittedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  scoreOutOf20: number;
  percentage: number;
  passed: boolean;
  difficultyFilter: 'all' | DifficultyLevel;
  previousBestScore?: number | null;
  previousAttemptScore?: number | null;
  improvementDelta?: number | null; // scoreOutOf20 - previousAttemptScore
  saved: boolean;
  corrections: QuizQuestionCorrection[];
}

export interface ChallengeResultEntry {
  challengeId: ChallengeId;
  pointsEarned: number;
  maxPoints: number;
  completedAt: string;
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  institution?: string;
  createdAt: string;
}

export interface StudentProgressState {
  favorites: string[];
  recentlyViewed: string[];
  completedLessons: string[];
  flashcardMastered: string[];
  simulatorCompleted: SimulatorId[];
  challengeResults: ChallengeResultEntry[];
  attempts: QuizAttemptResult[];
}

export interface FlashcardItem {
  id: string;
  deviceId: string;
  front: LocalizedText;
  back: LocalizedText;
  hint?: LocalizedText;
}

export type AppView =
  | 'catalog'
  | 'lesson'
  | 'quiz'
  | 'quizzes'
  | 'simulator'
  | 'challenges'
  | 'dashboard'
  | 'flashcards'
  | 'certificate';
