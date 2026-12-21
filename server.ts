import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { getQuestionsByDevice } from './src/data/quizzes/index.ts';
import type {
  ChallengeId,
  ChallengeResultEntry,
  DifficultyLevel,
  PublicQuizQuestion,
  QuizAttemptResult,
  QuizQuestion,
  QuizQuestionCorrection,
  SimulatorId,
  StudentProfile,
  StudentProgressState,
} from './src/types/academy.ts';

dotenv.config();

interface StoredStudent {
  id: string;
  fullName: string;
  email: string; // normalized lowercase
  institution: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
  progress: StudentProgressState;
}

interface StoreFile {
  students: StoredStudent[];
}

interface SessionEntry {
  studentId: string;
  createdAt: number;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'academy-store.json');
const SESSION_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

const VALID_DEVICE_IDS = new Set([
  'ecg',
  'ultrasound',
  'mri',
  'ct',
  'xray',
  'monitor',
  'defibrillator',
  'ventilator',
  'infusion',
  'nibp',
  'spo2',
  'hemodialysis',
  'laboratory',
  'surgical',
]);

const VALID_SIMULATOR_IDS = new Set<SimulatorId>([
  'ecg',
  'ultrasound',
  'monitor',
  'defibrillator',
  'infusion',
]);

const CHALLENGE_MAX_POINTS: Record<ChallengeId, number> = {
  'ecg-components': 100,
  'device-matching': 120,
  'sensor-principles': 120,
  'safety-audit': 150,
  'biomed-calculations': 160,
};

// In-memory bearer sessions (never written to client localStorage)
const sessions = new Map<string, SessionEntry>();

function emptyProgress(): StudentProgressState {
  return {
    favorites: [],
    recentlyViewed: [],
    completedLessons: [],
    flashcardMastered: [],
    simulatorCompleted: [],
    challengeResults: [],
    attempts: [],
  };
}

function normalizeProgress(raw: Partial<StudentProgressState> | undefined): StudentProgressState {
  return {
    favorites: Array.isArray(raw?.favorites) ? raw.favorites : [],
    recentlyViewed: Array.isArray(raw?.recentlyViewed) ? raw.recentlyViewed : [],
    completedLessons: Array.isArray(raw?.completedLessons) ? raw.completedLessons : [],
    flashcardMastered: Array.isArray(raw?.flashcardMastered) ? raw.flashcardMastered : [],
    simulatorCompleted: Array.isArray(raw?.simulatorCompleted) ? raw.simulatorCompleted : [],
    challengeResults: Array.isArray(raw?.challengeResults) ? raw.challengeResults : [],
    attempts: Array.isArray(raw?.attempts) ? raw.attempts : [],
  };
}

function loadStore(): StoreFile {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { students: [] };
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreFile>;
    if (!Array.isArray(parsed.students)) {
      return { students: [] };
    }
    // Backwards-compatible migration: preserve all existing users, histories, and grades
    const students = parsed.students.map((s) => ({
      ...s,
      progress: normalizeProgress(s.progress),
    }));
    return { students };
  } catch (err) {
    console.error('Failed to read academy store:', err);
    return { students: [] };
  }
}

function saveStore(store: StoreFile): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tempPath, STORE_PATH);
}

let store: StoreFile = loadStore();

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPassword(password: string, saltHex: string, expectedHashHex: string): boolean {
  const derived = crypto.scryptSync(password, saltHex, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

function toPublicProfile(student: StoredStudent): StudentProfile {
  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    institution: student.institution,
    createdAt: student.createdAt,
  };
}

function createSession(studentId: string): string {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, { studentId, createdAt: Date.now() });
  return token;
}

function pruneExpiredSessions(): void {
  const now = Date.now();
  for (const [token, entry] of sessions.entries()) {
    if (now - entry.createdAt > SESSION_TTL_MS) {
      sessions.delete(token);
    }
  }
}

function readBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  const token = header.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

function getAuthenticatedStudent(req: Request): StoredStudent | null {
  pruneExpiredSessions();
  const token = readBearerToken(req);
  if (!token) {
    return null;
  }
  const entry = sessions.get(token);
  if (!entry) {
    return null;
  }
  return store.students.find((s) => s.id === entry.studentId) ?? null;
}

interface AuthRequest extends Request {
  student?: StoredStudent;
}

function requireStudent(req: AuthRequest, res: Response, next: NextFunction): void {
  const student = getAuthenticatedStudent(req);
  if (!student) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  req.student = student;
  next();
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[\u0000-\u001F\u007F]/g, '').slice(0, maxLen);
}

function toPublicQuestion(q: QuizQuestion, shuffleOptions: boolean): PublicQuizQuestion {
  const indices = q.options.map((_, i) => i);
  // Shuffle MCQ answer choices when enabled; keep True/False in natural order
  const optionOrder = shuffleOptions && q.kind === 'mcq' ? shuffleArray(indices) : indices;
  return {
    id: q.id,
    deviceId: q.deviceId,
    kind: q.kind,
    difficulty: q.difficulty,
    question: q.question,
    options: optionOrder.map((origIdx) => q.options[origIdx]),
    optionOrder,
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // ---- Student Authentication Routes ----
  app.post('/api/auth/register', (req, res) => {
    const fullName = sanitizeText(req.body?.fullName, 100);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const institution = sanitizeText(req.body?.institution, 120);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Full name must be at least 2 characters.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must contain at least 8 characters.' });
      return;
    }

    const exists = store.students.some((s) => s.email === email);
    if (exists) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const student: StoredStudent = {
      id: `stu_${crypto.randomUUID()}`,
      fullName,
      email,
      institution,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
      progress: emptyProgress(),
    };

    store.students.push(student);
    saveStore(store);

    const token = createSession(student.id);
    res.status(201).json({
      token,
      student: toPublicProfile(student),
      progress: student.progress,
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || password.length === 0) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const student = store.students.find((s) => s.email === email);
    if (!student || !verifyPassword(password, student.passwordSalt, student.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    student.progress = normalizeProgress(student.progress);
    const token = createSession(student.id);
    res.json({
      token,
      student: toPublicProfile(student),
      progress: student.progress,
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    const token = readBearerToken(req);
    if (token) {
      sessions.delete(token);
    }
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireStudent, (req: AuthRequest, res) => {
    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    res.json({
      student: toPublicProfile(student),
      progress: student.progress,
    });
  });

  // ---- Student Private Progress Routes ----
  app.get('/api/student/progress', requireStudent, (req: AuthRequest, res) => {
    req.student!.progress = normalizeProgress(req.student!.progress);
    res.json({ progress: req.student!.progress });
  });

  app.post('/api/student/favorite', requireStudent, (req: AuthRequest, res) => {
    const deviceId = sanitizeText(req.body?.deviceId, 40);
    if (!VALID_DEVICE_IDS.has(deviceId)) {
      res.status(400).json({ error: 'Invalid device ID.' });
      return;
    }
    const student = req.student!;
    const idx = student.progress.favorites.indexOf(deviceId);
    if (idx >= 0) {
      student.progress.favorites.splice(idx, 1);
    } else {
      student.progress.favorites.push(deviceId);
    }
    saveStore(store);
    res.json({ favorites: student.progress.favorites });
  });

  app.post('/api/student/recent', requireStudent, (req: AuthRequest, res) => {
    const deviceId = sanitizeText(req.body?.deviceId, 40);
    if (!VALID_DEVICE_IDS.has(deviceId)) {
      res.status(400).json({ error: 'Invalid device ID.' });
      return;
    }
    const student = req.student!;
    student.progress.recentlyViewed = [
      deviceId,
      ...student.progress.recentlyViewed.filter((id) => id !== deviceId),
    ].slice(0, 6);
    saveStore(store);
    res.json({ recentlyViewed: student.progress.recentlyViewed });
  });

  app.post('/api/student/complete', requireStudent, (req: AuthRequest, res) => {
    const deviceId = sanitizeText(req.body?.deviceId, 40);
    const completed = Boolean(req.body?.completed ?? true);
    if (!VALID_DEVICE_IDS.has(deviceId)) {
      res.status(400).json({ error: 'Invalid device ID.' });
      return;
    }
    const student = req.student!;
    if (completed) {
      if (!student.progress.completedLessons.includes(deviceId)) {
        student.progress.completedLessons.push(deviceId);
      }
    } else {
      student.progress.completedLessons = student.progress.completedLessons.filter(
        (id) => id !== deviceId,
      );
    }
    saveStore(store);
    res.json({ completedLessons: student.progress.completedLessons });
  });

  app.post('/api/student/flashcard', requireStudent, (req: AuthRequest, res) => {
    const cardId = sanitizeText(req.body?.cardId, 60);
    if (!cardId || !/^[a-z0-9-]+$/i.test(cardId)) {
      res.status(400).json({ error: 'Invalid flashcard ID.' });
      return;
    }
    const student = req.student!;
    const idx = student.progress.flashcardMastered.indexOf(cardId);
    if (idx >= 0) {
      student.progress.flashcardMastered.splice(idx, 1);
    } else {
      student.progress.flashcardMastered.push(cardId);
    }
    saveStore(store);
    res.json({ flashcardMastered: student.progress.flashcardMastered });
  });

  // Virtual Medical Device Laboratory completion tracking
  app.post('/api/student/simulator', requireStudent, (req: AuthRequest, res) => {
    const simulatorId = sanitizeText(req.body?.simulatorId, 40) as SimulatorId;
    const completed = Boolean(req.body?.completed ?? true);
    if (!VALID_SIMULATOR_IDS.has(simulatorId)) {
      res.status(400).json({ error: 'Invalid simulator ID.' });
      return;
    }
    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    if (completed) {
      if (!student.progress.simulatorCompleted.includes(simulatorId)) {
        student.progress.simulatorCompleted.push(simulatorId);
      }
    } else {
      student.progress.simulatorCompleted = student.progress.simulatorCompleted.filter(
        (id) => id !== simulatorId,
      );
    }
    saveStore(store);
    res.json({ simulatorCompleted: student.progress.simulatorCompleted });
  });

  // Biomedical Engineering Challenges points tracking (keeps best score per challenge)
  app.post('/api/student/challenge', requireStudent, (req: AuthRequest, res) => {
    const challengeId = sanitizeText(req.body?.challengeId, 40) as ChallengeId;
    const maxPoints = CHALLENGE_MAX_POINTS[challengeId];
    if (!maxPoints) {
      res.status(400).json({ error: 'Invalid challenge ID.' });
      return;
    }
    const rawPts = Number(req.body?.pointsEarned);
    if (!Number.isFinite(rawPts) || rawPts < 0 || rawPts > maxPoints) {
      res.status(400).json({ error: 'Invalid points value.' });
      return;
    }
    const pointsEarned = Math.round(rawPts);

    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    const existingIdx = student.progress.challengeResults.findIndex(
      (c) => c.challengeId === challengeId,
    );
    const entry: ChallengeResultEntry = {
      challengeId,
      pointsEarned,
      maxPoints,
      completedAt: new Date().toISOString(),
    };
    if (existingIdx >= 0) {
      if (pointsEarned >= student.progress.challengeResults[existingIdx].pointsEarned) {
        student.progress.challengeResults[existingIdx] = entry;
      }
    } else {
      student.progress.challengeResults.push(entry);
    }
    saveStore(store);
    res.json({ challengeResults: student.progress.challengeResults });
  });

  // ---- Public Quiz Delivery (answers & explanations stripped, questions & options randomized!) ----
  app.get('/api/quizzes/:deviceId', (req, res) => {
    const deviceId = sanitizeText(req.params.deviceId, 40);
    if (!VALID_DEVICE_IDS.has(deviceId)) {
      res.status(404).json({ error: 'Device quiz not found.' });
      return;
    }

    const difficultyParam = sanitizeText(String(req.query.difficulty ?? 'all'), 16);
    const shuffleParam = req.query.shuffle !== 'false';
    const rawCount = Number(req.query.count ?? 12);
    const available = getQuestionsByDevice(deviceId);
    const count = Number.isFinite(rawCount)
      ? Math.min(Math.max(Math.floor(rawCount), 1), available.length)
      : available.length;

    let questions = available;
    if (
      difficultyParam === 'easy' ||
      difficultyParam === 'medium' ||
      difficultyParam === 'hard'
    ) {
      const filtered = questions.filter((q) => q.difficulty === difficultyParam);
      if (filtered.length > 0) {
        questions = filtered;
      }
    }

    if (shuffleParam) {
      questions = shuffleArray(questions);
    }

    const selected = questions.slice(0, count).map((q) => toPublicQuestion(q, shuffleParam));
    res.json({
      deviceId,
      totalAvailable: available.length,
      questions: selected,
    });
  });

  // ---- Server-Side Automatic Quiz Correction, Grading & Improvement Tracking ----
  app.post('/api/quizzes/:deviceId/submit', (req, res) => {
    const deviceId = sanitizeText(req.params.deviceId, 40);
    if (!VALID_DEVICE_IDS.has(deviceId)) {
      res.status(404).json({ error: 'Device quiz not found.' });
      return;
    }

    const rawAnswers = req.body?.answers;
    if (!Array.isArray(rawAnswers) || rawAnswers.length === 0 || rawAnswers.length > 24) {
      res.status(400).json({ error: 'Invalid quiz answers payload.' });
      return;
    }

    const durationSeconds = Math.min(
      Math.max(Math.floor(Number(req.body?.durationSeconds ?? 0)) || 0, 0),
      7200,
    );
    const difficultyRaw = sanitizeText(req.body?.difficultyFilter, 16);
    const difficultyFilter: 'all' | DifficultyLevel =
      difficultyRaw === 'easy' || difficultyRaw === 'medium' || difficultyRaw === 'hard'
        ? difficultyRaw
        : 'all';

    const bank = getQuestionsByDevice(deviceId);
    const questionMap = new Map(bank.map((q) => [q.id, q]));

    const seen = new Set<string>();
    const corrections: QuizQuestionCorrection[] = [];
    let correctCount = 0;

    for (const item of rawAnswers) {
      const questionId = sanitizeText(item?.questionId, 40);
      const selectedDisplayed = Number(item?.selectedIndex);
      if (!questionId || seen.has(questionId)) continue;
      const question = questionMap.get(questionId);
      if (!question) continue;
      seen.add(questionId);

      // Map displayed shuffled index back to original question option index safely
      let originalSelected = -1;
      if (
        Array.isArray(item?.optionOrder) &&
        item.optionOrder.length === question.options.length &&
        Number.isInteger(selectedDisplayed) &&
        selectedDisplayed >= 0 &&
        selectedDisplayed < item.optionOrder.length
      ) {
        const mapped = Number(item.optionOrder[selectedDisplayed]);
        if (Number.isInteger(mapped) && mapped >= 0 && mapped < question.options.length) {
          originalSelected = mapped;
        }
      } else if (
        Number.isInteger(selectedDisplayed) &&
        selectedDisplayed >= 0 &&
        selectedDisplayed < question.options.length
      ) {
        originalSelected = selectedDisplayed;
      }

      const isCorrect = originalSelected === question.correctIndex;
      if (isCorrect) correctCount += 1;

      corrections.push({
        questionId: question.id,
        question: question.question,
        kind: question.kind,
        difficulty: question.difficulty,
        options: question.options,
        selectedIndex: originalSelected,
        correctIndex: question.correctIndex,
        isCorrect,
        explanation: question.explanation,
      });
    }

    if (corrections.length === 0) {
      res.status(400).json({ error: 'No valid quiz questions matched.' });
      return;
    }

    const totalQuestions = corrections.length;
    const incorrectCount = totalQuestions - correctCount;
    const scoreOutOf20 = Math.round((correctCount / totalQuestions) * 20 * 100) / 100;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = scoreOutOf20 >= 10;

    const student = getAuthenticatedStudent(req);
    let previousAttemptScore: number | null = null;
    let previousBestScore: number | null = null;
    let improvementDelta: number | null = null;

    if (student) {
      student.progress = normalizeProgress(student.progress);
      const priorForDevice = student.progress.attempts.filter((a) => a.deviceId === deviceId);
      if (priorForDevice.length > 0) {
        previousAttemptScore = priorForDevice[0].scoreOutOf20;
        previousBestScore = Math.max(...priorForDevice.map((a) => a.scoreOutOf20));
        improvementDelta = Math.round((scoreOutOf20 - previousAttemptScore) * 100) / 100;
      }
    }

    const attempt: QuizAttemptResult = {
      id: `att_${crypto.randomUUID()}`,
      deviceId,
      submittedAt: new Date().toISOString(),
      durationSeconds,
      totalQuestions,
      correctCount,
      incorrectCount,
      scoreOutOf20,
      percentage,
      passed,
      difficultyFilter,
      previousAttemptScore,
      previousBestScore,
      improvementDelta,
      saved: Boolean(student),
      corrections,
    };

    if (student) {
      student.progress.attempts.unshift(attempt);
      if (passed && !student.progress.completedLessons.includes(deviceId)) {
        student.progress.completedLessons.push(deviceId);
      }
      saveStore(store);
    }

    res.json({ attempt });
  });

  // ---- Private Backend-Only Overview (never exposed on public UI) ----
  app.get('/api/internal/overview', (req, res) => {
    const configuredKey = process.env.ADMIN_ACCESS_KEY;
    if (!configuredKey || configuredKey.trim().length < 16) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    const provided = req.headers['x-admin-key'];
    if (typeof provided !== 'string') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    const a = Buffer.from(provided);
    const b = Buffer.from(configuredKey);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    res.json({
      studentCount: store.students.length,
      totalQuizAttempts: store.students.reduce((sum, s) => sum + s.progress.attempts.length, 0),
    });
  });

  // ---- Frontend Serving ----
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MedDevice Academy server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
