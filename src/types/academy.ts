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

export type UserRole = 'student' | 'admin';

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  institution?: string;
  academicLevel?: AcademicLevel;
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
  // Transformation extensions (backwards-compatible optional defaults normalized server-side)
  faultAttempts?: FaultAttemptResult[];
  examAttempts?: ExamAttemptResult[];
  explored3DDevices?: Lab3DDeviceId[];
  libraryFavorites?: string[];
  issuedCertificates?: IssuedCertificate[];
  achievements?: string[];
}

export interface FlashcardItem {
  id: string;
  deviceId: string;
  front: LocalizedText;
  back: LocalizedText;
  hint?: LocalizedText;
}

export type Lab3DDeviceId =
  | 'ecg'
  | 'ultrasound'
  | 'mri'
  | 'ct'
  | 'monitor'
  | 'defibrillator'
  | 'ventilator'
  | 'infusion';

export interface Lab3DComponentMeta {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  spec: LocalizedText;
  principle: LocalizedText;
  colorHex: string;
}

export interface Lab3DDeviceMeta {
  id: Lab3DDeviceId;
  code: string;
  category: DeviceCategory;
  name: LocalizedText;
  subtitle: LocalizedText;
  operatingPrinciple: LocalizedText;
  specs: { label: LocalizedText; value: string }[];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  components: Lab3DComponentMeta[];
}

export type FaultCategory =
  | 'ecg-signal'
  | 'monitor-sensor'
  | 'ultrasound-image'
  | 'infusion-alarm'
  | 'defibrillator-error';

export interface FaultScenario {
  id: string;
  category: FaultCategory;
  deviceId: string;
  difficulty: DifficultyLevel;
  points: number;
  title: LocalizedText;
  context: LocalizedText;
  symptoms: LocalizedText[];
  clue: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  safetyNote: LocalizedText;
  isCustom?: boolean;
}

export interface PublicFaultScenario {
  id: string;
  category: FaultCategory;
  deviceId: string;
  difficulty: DifficultyLevel;
  points: number;
  title: LocalizedText;
  context: LocalizedText;
  symptoms: LocalizedText[];
  clue: LocalizedText;
  options: LocalizedText[];
  optionOrder: number[];
  safetyNote: LocalizedText;
  isCustom?: boolean;
}

export interface FaultAttemptResult {
  id: string;
  scenarioId: string;
  category: FaultCategory;
  difficulty: DifficultyLevel;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
  explanation: LocalizedText;
  submittedAt: string;
  saved: boolean;
}

export type AcademicLevel = 'L1' | 'L2' | 'L3' | 'M1' | 'M2';
export type ExamQuestionKind =
  | 'mcq'
  | 'tf'
  | 'problem'
  | 'case-study'
  | 'interpretation'
  | 'research';

export interface MasterModuleItem {
  id: string;
  code: string;
  level: 'M1' | 'M2';
  title: LocalizedText;
  summary: LocalizedText;
  objectives: LocalizedText[];
  caseStudy: {
    title: LocalizedText;
    scenario: LocalizedText;
    deliverable: LocalizedText;
  };
  keyConcept: string;
  suggestedSimId?: SimulatorId;
  suggestedLab3DId?: Lab3DDeviceId;
}

export interface ResearchAssignmentItem {
  id: string;
  level: AcademicLevel;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverable: LocalizedText;
  createdAt: string;
}

export interface ExamQuestion {
  id: string;
  level: AcademicLevel;
  subject: LocalizedText;
  kind: ExamQuestionKind;
  difficulty: DifficultyLevel;
  points: number;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface PublicExamQuestion {
  id: string;
  level: AcademicLevel;
  subject: LocalizedText;
  kind: ExamQuestionKind;
  difficulty: DifficultyLevel;
  points: number;
  question: LocalizedText;
  options: LocalizedText[];
  optionOrder: number[];
}

export interface ExamCorrectionItem {
  questionId: string;
  subject: LocalizedText;
  kind: ExamQuestionKind;
  difficulty: DifficultyLevel;
  question: LocalizedText;
  options: LocalizedText[];
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
  explanation: LocalizedText;
}

export interface ExamAttemptResult {
  id: string;
  level: AcademicLevel;
  submittedAt: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  pointsEarned: number;
  maxPoints: number;
  scoreOutOf20: number;
  percentage: number;
  passed: boolean;
  saved: boolean;
  corrections: ExamCorrectionItem[];
}

export interface IssuedCertificate {
  reference: string;
  studentId: string;
  studentName: string;
  deviceId: string;
  courseTitle: LocalizedText;
  scoreOutOf20: number | null;
  issuedAt: string;
  verifiedBy: 'lesson-completion' | 'quiz-pass' | 'both';
}

export type LibraryCategory =
  | 'summary'
  | 'standards'
  | 'diagram-guide'
  | 'formulas'
  | 'study-guide'
  | 'safety';

export interface LibraryDocument {
  id: string;
  category: LibraryCategory;
  deviceId?: string;
  level?: AcademicLevel;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  author: string;
  updatedAt: string;
  tags: string[];
  sections?: { heading: LocalizedText; bullets: LocalizedText[] }[];
  externalUrl?: string;
  isCustom?: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  severity: 'info' | 'update' | 'exam';
  createdAt: string;
}

export interface CustomCourseItem {
  id: string;
  code: string;
  category: DeviceCategory;
  level: AcademicLevel;
  title: LocalizedText;
  summary: LocalizedText;
  operatingPrinciple: LocalizedText;
  safetyNote: LocalizedText;
  createdAt: string;
  updatedAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  institution: string;
  totalPoints: number;
  challengesCompleted: number;
  badgesCount: number;
  isCurrentStudent?: boolean;
}

export interface AdminActivityItem {
  id: string;
  action: string;
  detail: string;
  createdAt: string;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  source?: 'ai' | 'offline-faq' | 'system';
  createdAt: string;
}

export type AppView =
  | 'catalog'
  | 'lesson'
  | 'quiz'
  | 'quizzes'
  | 'simulator'
  | 'lab3d'
  | 'faults'
  | 'tutor'
  | 'exams'
  | 'challenges'
  | 'library'
  | 'dashboard'
  | 'flashcards'
  | 'certificate'
  | 'admin';
