import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AcademicLevel,
  ChallengeId,
  DifficultyLevel,
  ExamAttemptResult,
  FaultAttemptResult,
  IssuedCertificate,
  Lab3DDeviceId,
  PublicExamQuestion,
  PublicFaultScenario,
  PublicQuizQuestion,
  QuizAttemptResult,
  QuizSubmissionAnswer,
  SimulatorId,
  StudentProfile,
  StudentProgressState,
} from '../types/academy.ts';

const CSRF_HEADER_NAME = 'X-Requested-With';
const CSRF_HEADER_VALUE = 'MedDeviceAcademy';

interface AuthContextValue {
  student: StudentProfile | null;
  progress: StudentProgressState;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  sessionLoading: boolean;
  authConfigured: boolean | null;
  authProjectHost: string | null;
  verifyAdminAccess: () => Promise<{ authenticated: boolean; authorized: boolean }>;
  authHeaders: (activeToken?: string | null) => HeadersInit;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string; code?: string }>;
  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    institution?: string;
    academicLevel?: AcademicLevel;
  }) => Promise<{
    ok: boolean;
    error?: string;
    code?: string;
    requiresEmailConfirmation?: boolean;
    message?: string;
  }>;
  updateProfile: (payload: {
    academicLevel?: AcademicLevel;
    institution?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string; code?: string; message?: string }>;
  confirmPasswordReset: (accessToken: string, newPassword: string) => Promise<{ ok: boolean; error?: string; code?: string; message?: string }>;
  resendConfirmation: (email: string) => Promise<{ ok: boolean; error?: string; code?: string; message?: string }>;
  toggleFavorite: (deviceId: string) => Promise<void>;
  recordRecent: (deviceId: string) => Promise<void>;
  toggleComplete: (deviceId: string, completed?: boolean) => Promise<void>;
  toggleFlashcardMastered: (cardId: string) => Promise<void>;
  toggleSimulatorCompleted: (simulatorId: SimulatorId, completed?: boolean) => Promise<void>;
  recordExplored3D: (deviceId: Lab3DDeviceId) => Promise<void>;
  toggleLibraryFavorite: (docId: string) => Promise<void>;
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
  fetchFaultScenarios: () => Promise<PublicFaultScenario[]>;
  submitFaultScenario: (
    scenarioId: string,
    payload: { selectedIndex: number; optionOrder: number[] },
  ) => Promise<FaultAttemptResult>;
  fetchExamQuestions: (level: AcademicLevel) => Promise<PublicExamQuestion[]>;
  submitExam: (
    level: AcademicLevel,
    payload: { answers: QuizSubmissionAnswer[]; durationSeconds: number },
  ) => Promise<ExamAttemptResult>;
  issueCertificate: (deviceId: string) => Promise<{ ok: boolean; certificate?: IssuedCertificate; error?: string }>;
}

const EMPTY_PROGRESS: StudentProgressState = {
  favorites: [],
  recentlyViewed: [],
  completedLessons: [],
  flashcardMastered: [],
  simulatorCompleted: [],
  challengeResults: [],
  attempts: [],
  faultAttempts: [],
  examAttempts: [],
  explored3DDevices: [],
  libraryFavorites: [],
  issuedCertificates: [],
  achievements: [],
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Strictly held in React memory (never persisted to localStorage/sessionStorage);
  // cross-refresh persistence is handled by the server-issued HttpOnly session cookie.
  const [token, setToken] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [serverIsAdmin, setServerIsAdmin] = useState(false);
  const [progress, setProgress] = useState<StudentProgressState>(EMPTY_PROGRESS);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [authConfigured, setAuthConfigured] = useState<boolean | null>(null);
  const [authProjectHost, setAuthProjectHost] = useState<string | null>(null);

  const authHeaders = useCallback(
    (activeToken?: string | null): HeadersInit => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
      };
      const t = activeToken ?? token;
      if (t) {
        headers.Authorization = `Bearer ${t}`;
      }
      return headers;
    },
    [token],
  );

  // Check server Supabase Auth configuration status & restore verified session on load
  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/config-status', {
      credentials: 'include',
      headers: { [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE },
    })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as { configured?: boolean; projectHost?: string | null };
      })
      .then((data) => {
        if (cancelled || !data) return;
        setAuthConfigured(Boolean(data.configured));
        setAuthProjectHost(typeof data.projectHost === 'string' ? data.projectHost : null);
      })
      .catch(() => {
        if (!cancelled) setAuthConfigured(null);
      });

    fetch('/api/auth/me', {
      credentials: 'include',
      headers: { [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE },
    })
      .then(async (res) => {
        if (res.status === 503) {
          if (!cancelled) setAuthConfigured(false);
          return null;
        }
        if (!res.ok) return null;
        return (await res.json()) as {
          isAdmin?: boolean;
          student?: StudentProfile;
          progress?: StudentProgressState;
        };
      })
      .then((data) => {
        if (cancelled || !data?.student) return;
        setAuthConfigured(true);
        setStudent(data.student);
        setServerIsAdmin(Boolean(data.isAdmin === true));
        setProgress({
          ...EMPTY_PROGRESS,
          ...(data.progress ?? {}),
        });
      })
      .catch(() => {
        // Ignore offline/network failures during session check
      })
      .finally(() => {
        if (!cancelled) setSessionLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const verifyAdminAccess = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/status', {
        credentials: 'include',
        headers: authHeaders(token),
      });
      if (!res.ok) {
        setServerIsAdmin(false);
        return { authenticated: false, authorized: false };
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        authorized?: boolean;
      };
      const authenticated = Boolean(data.authenticated === true);
      const authorized = Boolean(authenticated && data.authorized === true);
      setServerIsAdmin(authorized);
      return { authenticated, authorized };
    } catch {
      setServerIsAdmin(false);
      return { authenticated: false, authorized: false };
    }
  }, [authHeaders, token]);

  const isAuthenticated = Boolean(student);
  const isAdmin = Boolean(student && serverIsAdmin);

  const safeReadJson = useCallback(async <T,>(res: Response): Promise<T | null> => {
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }
    try {
      return (await res.json()) as T;
    } catch {
      return null;
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await safeReadJson<{
          token?: string;
          isAdmin?: boolean;
          student?: StudentProfile;
          progress?: StudentProgressState;
          error?: string;
          code?: string;
        }>(res);
        if (data?.code === 'SUPABASE_NOT_CONFIGURED') {
          setAuthConfigured(false);
        }
        if (!res.ok || !data?.student) {
          return {
            ok: false,
            code: data?.code,
            error:
              data?.error ||
              (data === null
                ? `Server error (${res.status}). API endpoint unavailable.`
                : 'Unable to sign in.'),
          };
        }
        setAuthConfigured(true);
        setToken(data.token ?? null);
        setStudent(data.student);
        setServerIsAdmin(Boolean(data.isAdmin === true));
        setProgress({
          ...EMPTY_PROGRESS,
          ...(data.progress ?? {}),
        });
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [safeReadJson],
  );

  const register = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      password: string;
      institution?: string;
      academicLevel?: AcademicLevel;
    }) => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
          },
          body: JSON.stringify(payload),
        });
        const data = await safeReadJson<{
          ok?: boolean;
          token?: string;
          isAdmin?: boolean;
          student?: StudentProfile;
          progress?: StudentProgressState;
          requiresEmailConfirmation?: boolean;
          message?: string;
          error?: string;
          code?: string;
        }>(res);
        if (data?.code === 'SUPABASE_NOT_CONFIGURED') {
          setAuthConfigured(false);
        }
        if (!res.ok) {
          return {
            ok: false,
            code: data?.code,
            error:
              data?.error ||
              (data === null
                ? `Server error (${res.status}). API endpoint unavailable.`
                : 'Unable to create account.'),
          };
        }
        setAuthConfigured(true);
        if (data?.requiresEmailConfirmation) {
          setToken(null);
          setStudent(null);
          setServerIsAdmin(false);
          setProgress(EMPTY_PROGRESS);
          return {
            ok: true,
            requiresEmailConfirmation: true,
            message:
              data.message ||
              'Account created! Please check your email inbox to confirm your account before signing in.',
          };
        }
        if (!data?.student) {
          return {
            ok: false,
            error: data?.error || 'Unable to create account.',
          };
        }
        setToken(data.token ?? null);
        setStudent(data.student);
        setServerIsAdmin(Boolean(data.isAdmin === true));
        setProgress({
          ...EMPTY_PROGRESS,
          ...(data.progress ?? {}),
        });
        return { ok: true, requiresEmailConfirmation: false };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [safeReadJson],
  );

  const updateProfile = useCallback(
    async (payload: { academicLevel?: AcademicLevel; institution?: string }) => {
      if (!isAuthenticated) return { ok: false, error: 'Authentication required.' };
      try {
        const res = await fetch('/api/student/profile', {
          method: 'PATCH',
          credentials: 'include',
          headers: authHeaders(token),
          body: JSON.stringify(payload),
        });
        const data = await safeReadJson<{ student?: StudentProfile; error?: string }>(res);
        if (!res.ok || !data?.student) {
          return {
            ok: false,
            error:
              data?.error ||
              (data === null
                ? `Server error (${res.status}). API endpoint unavailable.`
                : 'Unable to update profile.'),
          };
        }
        setStudent(data.student);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error updating profile.' };
      }
    },
    [authHeaders, isAuthenticated, safeReadJson, token],
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
      });
    } catch {
      // Always clear local UI state even if network request fails
    } finally {
      setToken(null);
      setStudent(null);
      setServerIsAdmin(false);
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
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/favorite', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { favorites: string[] };
        setProgress((prev) => ({ ...prev, favorites: data.favorites }));
      }
    },
    [authHeaders, isAuthenticated, token],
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
      if (!isAuthenticated) return;
      await fetch('/api/student/recent', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId }),
      });
    },
    [authHeaders, isAuthenticated, token],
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
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/complete', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId, completed: nextVal }),
      });
      if (res.ok) {
        const data = (await res.json()) as { completedLessons: string[]; achievements?: string[] };
        setProgress((prev) => ({
          ...prev,
          completedLessons: data.completedLessons,
          achievements: data.achievements ?? prev.achievements,
        }));
      }
    },
    [authHeaders, isAuthenticated, progress.completedLessons, token],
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
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/flashcard', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ cardId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { flashcardMastered: string[] };
        setProgress((prev) => ({ ...prev, flashcardMastered: data.flashcardMastered }));
      }
    },
    [authHeaders, isAuthenticated, token],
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
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/simulator', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ simulatorId, completed: nextVal }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          simulatorCompleted: SimulatorId[];
          achievements?: string[];
        };
        setProgress((prev) => ({
          ...prev,
          simulatorCompleted: data.simulatorCompleted,
          achievements: data.achievements ?? prev.achievements,
        }));
      }
    },
    [authHeaders, isAuthenticated, progress.simulatorCompleted, token],
  );

  const recordExplored3D = useCallback(
    async (deviceId: Lab3DDeviceId) => {
      setProgress((prev) => ({
        ...prev,
        explored3DDevices: Array.from(new Set([...(prev.explored3DDevices ?? []), deviceId])),
      }));
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/lab3d', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ deviceId }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          explored3DDevices: Lab3DDeviceId[];
          achievements?: string[];
        };
        setProgress((prev) => ({
          ...prev,
          explored3DDevices: data.explored3DDevices,
          achievements: data.achievements ?? prev.achievements,
        }));
      }
    },
    [authHeaders, isAuthenticated, token],
  );

  const toggleLibraryFavorite = useCallback(
    async (docId: string) => {
      setProgress((prev) => {
        const cur = prev.libraryFavorites ?? [];
        const exists = cur.includes(docId);
        return {
          ...prev,
          libraryFavorites: exists ? cur.filter((id) => id !== docId) : [...cur, docId],
        };
      });
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/library-favorite', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ docId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { libraryFavorites: string[] };
        setProgress((prev) => ({ ...prev, libraryFavorites: data.libraryFavorites }));
      }
    },
    [authHeaders, isAuthenticated, token],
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
      if (!isAuthenticated) return;
      const res = await fetch('/api/student/challenge', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify({ challengeId, pointsEarned: entry.pointsEarned }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          challengeResults: StudentProgressState['challengeResults'];
          achievements?: string[];
        };
        setProgress((prev) => ({
          ...prev,
          challengeResults: data.challengeResults,
          achievements: data.achievements ?? prev.achievements,
        }));
      }
    },
    [authHeaders, isAuthenticated, token],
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
      if (!res.ok) throw new Error('Failed to load quiz questions.');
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
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Failed to grade quiz.');
      }
      const data = (await res.json()) as { attempt: QuizAttemptResult; achievements?: string[] };
      if (data.attempt.saved) {
        setProgress((prev) => ({
          ...prev,
          attempts: [data.attempt, ...prev.attempts],
          completedLessons:
            data.attempt.passed && !prev.completedLessons.includes(deviceId)
              ? [...prev.completedLessons, deviceId]
              : prev.completedLessons,
          achievements: data.achievements ?? prev.achievements,
        }));
      }
      return data.attempt;
    },
    [authHeaders, token],
  );

  const fetchFaultScenarios = useCallback(async () => {
    const res = await fetch('/api/faults');
    if (!res.ok) throw new Error('Failed to load fault scenarios.');
    const data = (await res.json()) as { scenarios: PublicFaultScenario[] };
    return data.scenarios;
  }, []);

  const submitFaultScenario = useCallback(
    async (scenarioId: string, payload: { selectedIndex: number; optionOrder: number[] }) => {
      const res = await fetch(`/api/faults/${encodeURIComponent(scenarioId)}/submit`, {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Failed to evaluate scenario.');
      }
      const data = (await res.json()) as { attempt: FaultAttemptResult; achievements?: string[] };
      if (data.attempt.saved) {
        setProgress((prev) => ({
          ...prev,
          faultAttempts: [data.attempt, ...(prev.faultAttempts ?? [])].slice(0, 60),
          achievements: data.achievements ?? prev.achievements,
        }));
      }
      return data.attempt;
    },
    [authHeaders, token],
  );

  const fetchExamQuestions = useCallback(async (level: AcademicLevel) => {
    const res = await fetch(`/api/exams/${encodeURIComponent(level)}`);
    if (!res.ok) throw new Error('Failed to load exam questions.');
    const data = (await res.json()) as { questions: PublicExamQuestion[] };
    return data.questions;
  }, []);

  const submitExam = useCallback(
    async (
      level: AcademicLevel,
      payload: { answers: QuizSubmissionAnswer[]; durationSeconds: number },
    ) => {
      const res = await fetch(`/api/exams/${encodeURIComponent(level)}/submit`, {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Failed to grade exam.');
      }
      const data = (await res.json()) as { attempt: ExamAttemptResult; achievements?: string[] };
      if (data.attempt.saved) {
        setProgress((prev) => ({
          ...prev,
          examAttempts: [data.attempt, ...(prev.examAttempts ?? [])].slice(0, 40),
          achievements: data.achievements ?? prev.achievements,
        }));
      }
      return data.attempt;
    },
    [authHeaders, token],
  );

  const issueCertificate = useCallback(
    async (deviceId: string) => {
      if (!isAuthenticated) {
        return { ok: false, error: 'Sign in required to issue a server-verified certificate.' };
      }
      try {
        const res = await fetch('/api/certificates/issue', {
          method: 'POST',
          credentials: 'include',
          headers: authHeaders(token),
          body: JSON.stringify({ deviceId }),
        });
        const data = (await res.json()) as { certificate?: IssuedCertificate; error?: string };
        if (!res.ok || !data.certificate) {
          return { ok: false, error: data.error || 'Certificate conditions not yet met.' };
        }
        setProgress((prev) => ({
          ...prev,
          issuedCertificates: [
            data.certificate!,
            ...(prev.issuedCertificates ?? []).filter((c) => c.deviceId !== deviceId),
          ],
        }));
        return { ok: true, certificate: data.certificate };
      } catch {
        return { ok: false, error: 'Network error issuing certificate.' };
      }
    },
    [authHeaders, isAuthenticated, token],
  );

  const requestPasswordReset = useCallback(
    async (email: string) => {
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
          },
          body: JSON.stringify({ email }),
        });
        const data = await safeReadJson<{ ok?: boolean; message?: string; error?: string; code?: string }>(res);
        if (!res.ok) {
          return { ok: false, code: data?.code, error: data?.error || 'Unable to send reset email.' };
        }
        return { ok: true, message: data?.message };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [safeReadJson],
  );

  const confirmPasswordReset = useCallback(
    async (accessToken: string, newPassword: string) => {
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
          },
          body: JSON.stringify({ accessToken, newPassword }),
        });
        const data = await safeReadJson<{ ok?: boolean; message?: string; error?: string; code?: string }>(res);
        if (!res.ok) {
          return { ok: false, code: data?.code, error: data?.error || 'Unable to update password.' };
        }
        return { ok: true, message: data?.message };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [safeReadJson],
  );

  const resendConfirmation = useCallback(
    async (email: string) => {
      try {
        const res = await fetch('/api/auth/resend-confirmation', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            [CSRF_HEADER_NAME]: CSRF_HEADER_VALUE,
          },
          body: JSON.stringify({ email }),
        });
        const data = await safeReadJson<{ ok?: boolean; message?: string; error?: string; code?: string }>(res);
        if (!res.ok) {
          return { ok: false, code: data?.code, error: data?.error || 'Unable to resend confirmation email.' };
        }
        return { ok: true, message: data?.message };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [safeReadJson],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      student,
      progress,
      token,
      isAuthenticated,
      isAdmin,
      sessionLoading,
      authConfigured,
      authProjectHost,
      verifyAdminAccess,
      authHeaders,
      login,
      register,
      updateProfile,
      logout,
      requestPasswordReset,
      confirmPasswordReset,
      resendConfirmation,
      toggleFavorite,
      recordRecent,
      toggleComplete,
      toggleFlashcardMastered,
      toggleSimulatorCompleted,
      recordExplored3D,
      toggleLibraryFavorite,
      recordChallengeResult,
      fetchQuizQuestions,
      submitQuiz,
      fetchFaultScenarios,
      submitFaultScenario,
      fetchExamQuestions,
      submitExam,
      issueCertificate,
    }),
    [
      student,
      progress,
      token,
      isAuthenticated,
      isAdmin,
      sessionLoading,
      authConfigured,
      authProjectHost,
      verifyAdminAccess,
      authHeaders,
      login,
      register,
      updateProfile,
      logout,
      requestPasswordReset,
      confirmPasswordReset,
      resendConfirmation,
      toggleFavorite,
      recordRecent,
      toggleComplete,
      toggleFlashcardMastered,
      toggleSimulatorCompleted,
      recordExplored3D,
      toggleLibraryFavorite,
      recordChallengeResult,
      fetchQuizQuestions,
      submitQuiz,
      fetchFaultScenarios,
      submitFaultScenario,
      fetchExamQuestions,
      submitExam,
      issueCertificate,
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
