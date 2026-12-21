import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type {
  ChallengeId,
  DifficultyLevel,
  PublicQuizQuestion,
  QuizAttemptResult,
  QuizSubmissionAnswer,
  SimulatorId,
  StudentProfile,
  StudentProgressState,
} from '../types/academy.ts';

interface AuthContextValue {
  student: StudentProfile | null;
  progress: StudentProgressState;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    institution?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  toggleFavorite: (deviceId: string) => Promise<void>;
  recordRecent: (deviceId: string) => Promise<void>;
  toggleComplete: (deviceId: string, completed?: boolean) => Promise<void>;
  toggleFlashcardMastered: (cardId: string) => Promise<void>;
  toggleSimulatorCompleted: (simulatorId: SimulatorId, completed?: boolean) => Promise<void>;
  recordChallengeResult: (challengeId: ChallengeId, pointsEarned: number, maxPoints: number) => Promise<void>;
  fetchQuizQuestions: (
    deviceId: string,
    opts: { difficulty: 'all' | DifficultyLevel; shuffle: boolean; count: number },
  ) => Promise<PublicQuizQuestion[]>;
  submitQuiz: (
    deviceId: string,
    payload: {
      answers: QuizSubmissionAnswer[];
      durationSeconds: number;
      difficultyFilter: 'all' | DifficultyLevel;
    },
  ) => Promise<QuizAttemptResult>;
}

const EMPTY_PROGRESS: StudentProgressState = {
  favorites: [],
  recentlyViewed: [],
  completedLessons: [],
  flashcardMastered: [],
  simulatorCompleted: [],
  challengeResults: [],
  attempts: [],
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Strictly held in React memory (never persisted to localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [progress, setProgress] = useState<StudentProgressState>(EMPTY_PROGRESS);

  const authHeaders = useCallback(
    (activeToken?: string | null): HeadersInit => {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const t = activeToken ?? token;
      if (t) {
        headers.Authorization = `Bearer ${t}`;
      }
      return headers;
    },
    [token],
  );

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        token?: string;
        student?: StudentProfile;
        progress?: StudentProgressState;
        error?: string;
      };
      if (!res.ok || !data.token || !data.student) {
        return { ok: false, error: data.error || 'Unable to sign in.' };
      }
      setToken(data.token);
      setStudent(data.student);
      setProgress({
        ...EMPTY_PROGRESS,
        ...(data.progress ?? {}),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const register = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      password: string;
      institution?: string;
    }) => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = (await res.json()) as {
          token?: string;
          student?: StudentProfile;
          progress?: StudentProgressState;
          error?: string;
        };
        if (!res.ok || !data.token || !data.student) {
          return { ok: false, error: data.error || 'Unable to create account.' };
        }
        setToken(data.token);
        setStudent(data.student);
        setProgress({
          ...EMPTY_PROGRESS,
          ...(data.progress ?? {}),
        });
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      if (token) {
        await fetch('/api/auth/logout', { method: 'POST', headers: authHeaders(token) });
      }
    } finally {
      setToken(null);
      setStudent(null);
      setProgress(EMPTY_PROGRESS);
    }
  }, [authHeaders, token]);

  const toggleFavorite = useCallback(
    async (deviceId: string) => {
      setProgress((prev) => {
        const exists = prev.favorites.includes(deviceId);
        return {
          ...prev,
          favorites: exists
            ? prev.favorites.filter((id) => id !== deviceId)
            : [...prev.favorites, deviceId],
        };
      });
      if (!token) return;
      const res = await fetch('/api/student/favorite', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { favorites: string[] };
        setProgress((prev) => ({ ...prev, favorites: data.favorites }));
      }
    },
    [authHeaders, token],
  );

  const recordRecent = useCallback(
    async (deviceId: string) => {
      setProgress((prev) => ({
        ...prev,
        recentlyViewed: [
          deviceId,
          ...prev.recentlyViewed.filter((id) => id !== deviceId),
        ].slice(0, 6),
      }));
      if (!token) return;
      await fetch('/api/student/recent', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId }),
      });
    },
    [authHeaders, token],
  );

  const toggleComplete = useCallback(
    async (deviceId: string, completed?: boolean) => {
      const nextVal = completed ?? !progress.completedLessons.includes(deviceId);
      setProgress((prev) => ({
        ...prev,
        completedLessons: nextVal
          ? Array.from(new Set([...prev.completedLessons, deviceId]))
          : prev.completedLessons.filter((id) => id !== deviceId),
      }));
      if (!token) return;
      const res = await fetch('/api/student/complete', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId, completed: nextVal }),
      });
      if (res.ok) {
        const data = (await res.json()) as { completedLessons: string[] };
        setProgress((prev) => ({ ...prev, completedLessons: data.completedLessons }));
      }
    },
    [authHeaders, progress.completedLessons, token],
  );

  const toggleFlashcardMastered = useCallback(
    async (cardId: string) => {
      setProgress((prev) => {
        const exists = prev.flashcardMastered.includes(cardId);
        return {
          ...prev,
          flashcardMastered: exists
            ? prev.flashcardMastered.filter((id) => id !== cardId)
            : [...prev.flashcardMastered, cardId],
        };
      });
      if (!token) return;
      const res = await fetch('/api/student/flashcard', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ cardId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { flashcardMastered: string[] };
        setProgress((prev) => ({ ...prev, flashcardMastered: data.flashcardMastered }));
      }
    },
    [authHeaders, token],
  );

  const toggleSimulatorCompleted = useCallback(
    async (simulatorId: SimulatorId, completed?: boolean) => {
      const nextVal = completed ?? !progress.simulatorCompleted.includes(simulatorId);
      setProgress((prev) => ({
        ...prev,
        simulatorCompleted: nextVal
          ? Array.from(new Set([...prev.simulatorCompleted, simulatorId]))
          : prev.simulatorCompleted.filter((id) => id !== simulatorId),
      }));
      if (!token) return;
      const res = await fetch('/api/student/simulator', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ simulatorId, completed: nextVal }),
      });
      if (res.ok) {
        const data = (await res.json()) as { simulatorCompleted: SimulatorId[] };
        setProgress((prev) => ({ ...prev, simulatorCompleted: data.simulatorCompleted }));
      }
    },
    [authHeaders, progress.simulatorCompleted, token],
  );

  const recordChallengeResult = useCallback(
    async (challengeId: ChallengeId, pointsEarned: number, maxPoints: number) => {
      const entry = {
        challengeId,
        pointsEarned: Math.round(pointsEarned),
        maxPoints,
        completedAt: new Date().toISOString(),
      };
      setProgress((prev) => {
        const existingIdx = prev.challengeResults.findIndex((c) => c.challengeId === challengeId);
        const nextList = [...prev.challengeResults];
        if (existingIdx >= 0) {
          if (entry.pointsEarned >= nextList[existingIdx].pointsEarned) {
            nextList[existingIdx] = entry;
          }
        } else {
          nextList.push(entry);
        }
        return { ...prev, challengeResults: nextList };
      });
      if (!token) return;
      const res = await fetch('/api/student/challenge', {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify({ challengeId, pointsEarned: entry.pointsEarned }),
      });
      if (res.ok) {
        const data = (await res.json()) as { challengeResults: StudentProgressState['challengeResults'] };
        setProgress((prev) => ({ ...prev, challengeResults: data.challengeResults }));
      }
    },
    [authHeaders, token],
  );

  const fetchQuizQuestions = useCallback(
    async (
      deviceId: string,
      opts: { difficulty: 'all' | DifficultyLevel; shuffle: boolean; count: number },
    ) => {
      const params = new URLSearchParams({
        difficulty: opts.difficulty,
        shuffle: String(opts.shuffle),
        count: String(opts.count),
      });
      const res = await fetch(`/api/quizzes/${encodeURIComponent(deviceId)}?${params.toString()}`);
      if (!res.ok) {
        throw new Error('Failed to load quiz questions.');
      }
      const data = (await res.json()) as { questions: PublicQuizQuestion[] };
      return data.questions;
    },
    [],
  );

  const submitQuiz = useCallback(
    async (
      deviceId: string,
      payload: {
        answers: QuizSubmissionAnswer[];
        durationSeconds: number;
        difficultyFilter: 'all' | DifficultyLevel;
      },
    ) => {
      const res = await fetch(`/api/quizzes/${encodeURIComponent(deviceId)}/submit`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Failed to grade quiz.');
      }
      const data = (await res.json()) as { attempt: QuizAttemptResult };
      if (data.attempt.saved) {
        setProgress((prev) => ({
          ...prev,
          attempts: [data.attempt, ...prev.attempts],
          completedLessons:
            data.attempt.passed && !prev.completedLessons.includes(deviceId)
              ? [...prev.completedLessons, deviceId]
              : prev.completedLessons,
        }));
      }
      return data.attempt;
    },
    [authHeaders, token],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      student,
      progress,
      token,
      isAuthenticated: Boolean(student && token),
      login,
      register,
      logout,
      toggleFavorite,
      recordRecent,
      toggleComplete,
      toggleFlashcardMastered,
      toggleSimulatorCompleted,
      recordChallengeResult,
      fetchQuizQuestions,
      submitQuiz,
    }),
    [
      student,
      progress,
      token,
      login,
      register,
      logout,
      toggleFavorite,
      recordRecent,
      toggleComplete,
      toggleFlashcardMastered,
      toggleSimulatorCompleted,
      recordChallengeResult,
      fetchQuizQuestions,
      submitQuiz,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
