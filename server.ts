import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { getQuestionsByDevice } from './src/data/quizzes/index.ts';
import { getDeviceById } from './src/data/devices/index.ts';
import { FAULT_SCENARIOS } from './src/data/faultScenarios.ts';
import { EXAM_QUESTIONS } from './src/data/exams.ts';
import type {
  AcademicLevel,
  AdminActivityItem,
  AnnouncementItem,
  ChallengeId,
  ChallengeResultEntry,
  CustomCourseItem,
  DifficultyLevel,
  ExamAttemptResult,
  ExamCorrectionItem,
  ExamQuestion,
  FaultAttemptResult,
  FaultCategory,
  FaultScenario,
  IssuedCertificate,
  Lab3DDeviceId,
  Language,
  LeaderboardEntry,
  LibraryDocument,
  PublicExamQuestion,
  PublicFaultScenario,
  PublicQuizQuestion,
  QuizAttemptResult,
  QuizQuestion,
  QuizQuestionCorrection,
  ResearchAssignmentItem,
  SimulatorId,
  StudentProfile,
  StudentProgressState,
  UserRole,
} from './src/types/academy.ts';

dotenv.config();

interface StoredStudent {
  id: string;
  fullName: string;
  email: string; // normalized lowercase
  institution: string;
  academicLevel?: AcademicLevel;
  role?: UserRole;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
  progress: StudentProgressState;
}

interface AdminConfig {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoreFile {
  students: StoredStudent[];
  adminConfig?: AdminConfig;
  announcements?: AnnouncementItem[];
  customCourses?: CustomCourseItem[];
  customDocuments?: LibraryDocument[];
  customScenarios?: FaultScenario[];
  researchAssignments?: ResearchAssignmentItem[];
  certificates?: IssuedCertificate[];
  activityLog?: AdminActivityItem[];
}

interface SessionEntry {
  studentId: string;
  createdAt: number;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'meddevice-academy-data')
  : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'academy-store.json');
const SESSION_COOKIE_NAME = 'mda_session';
const CSRF_HEADER_NAME = 'x-requested-with';
const CSRF_HEADER_VALUE = 'MedDeviceAcademy';
const AUTHORIZED_ADMIN_EMAIL = 'youceffares600@gmail.com';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const SESSION_TTL_SEC = Math.floor(SESSION_TTL_MS / 1000);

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

const VALID_LAB3D_IDS = new Set<Lab3DDeviceId>([
  'ecg',
  'ultrasound',
  'mri',
  'ct',
  'monitor',
  'defibrillator',
  'ventilator',
  'infusion',
]);

const VALID_LEVELS = new Set<AcademicLevel>(['L1', 'L2', 'L3', 'M1', 'M2']);

const VALID_FAULT_CATEGORIES = new Set<FaultCategory>([
  'ecg-signal',
  'monitor-sensor',
  'ultrasound-image',
  'infusion-alarm',
  'defibrillator-error',
]);

const CHALLENGE_MAX_POINTS: Record<ChallengeId, number> = {
  'ecg-components': 100,
  'device-matching': 120,
  'sensor-principles': 120,
  'safety-audit': 150,
  'biomed-calculations': 160,
};

// In-memory sessions (backed by HttpOnly cookie + Bearer fallback; never written to localStorage)
const sessions = new Map<string, SessionEntry>();

function resolveRole(email: string): UserRole {
  return email.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL ? 'admin' : 'student';
}

function emptyProgress(): StudentProgressState {
  return {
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
    faultAttempts: Array.isArray(raw?.faultAttempts) ? raw.faultAttempts : [],
    examAttempts: Array.isArray(raw?.examAttempts) ? raw.examAttempts : [],
    explored3DDevices: Array.isArray(raw?.explored3DDevices) ? raw.explored3DDevices : [],
    libraryFavorites: Array.isArray(raw?.libraryFavorites) ? raw.libraryFavorites : [],
    issuedCertificates: Array.isArray(raw?.issuedCertificates) ? raw.issuedCertificates : [],
    achievements: Array.isArray(raw?.achievements) ? raw.achievements : [],
  };
}

function computeAchievements(progress: StudentProgressState): string[] {
  const badges = new Set<string>(progress.achievements ?? []);
  if (progress.completedLessons.length >= 1) badges.add('first-lesson');
  if (progress.completedLessons.length >= 7) badges.add('half-curriculum');
  if (progress.completedLessons.length >= 14) badges.add('master-curriculum');
  if (progress.attempts.some((a) => a.passed)) badges.add('quiz-pass');
  if (progress.attempts.some((a) => a.scoreOutOf20 >= 18)) badges.add('quiz-excellence');
  if (progress.simulatorCompleted.length >= 3) badges.add('lab-practitioner');
  if ((progress.explored3DDevices?.length ?? 0) >= 4) badges.add('explorer-3d');
  if ((progress.faultAttempts?.filter((f) => f.isCorrect).length ?? 0) >= 3) {
    badges.add('fault-detective');
  }
  if ((progress.examAttempts?.filter((e) => e.passed).length ?? 0) >= 1) badges.add('exam-pass');
  if (progress.challengeResults.length >= 3) badges.add('challenge-solver');
  return Array.from(badges);
}

function loadStore(): StoreFile {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return {
        students: [],
        announcements: [],
        customCourses: [],
        customDocuments: [],
        customScenarios: [],
        researchAssignments: [],
        certificates: [],
        activityLog: [],
      };
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreFile>;
    const students = Array.isArray(parsed.students)
      ? parsed.students.map((s) => ({
          ...s,
          email: typeof s.email === 'string' ? s.email.trim().toLowerCase() : '',
          academicLevel: VALID_LEVELS.has(s.academicLevel as AcademicLevel)
            ? s.academicLevel
            : 'L1',
          // Enforce exclusive administrator role on every store load
          role: resolveRole(typeof s.email === 'string' ? s.email : ''),
          progress: normalizeProgress(s.progress),
        }))
      : [];
    return {
      students,
      adminConfig: parsed.adminConfig,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
      customCourses: Array.isArray(parsed.customCourses) ? parsed.customCourses : [],
      customDocuments: Array.isArray(parsed.customDocuments) ? parsed.customDocuments : [],
      customScenarios: Array.isArray(parsed.customScenarios) ? parsed.customScenarios : [],
      researchAssignments: Array.isArray(parsed.researchAssignments) ? parsed.researchAssignments : [],
      certificates: Array.isArray(parsed.certificates) ? parsed.certificates : [],
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
    };
  } catch (err) {
    console.error('Failed to read academy store:', err);
    return {
      students: [],
      announcements: [],
      customCourses: [],
      customDocuments: [],
      customScenarios: [],
      researchAssignments: [],
      certificates: [],
      activityLog: [],
    };
  }
}

function saveStore(storeData: StoreFile): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tempPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(storeData, null, 2), { encoding: 'utf-8', mode: 0o600 });
    fs.renameSync(tempPath, STORE_PATH);
  } catch (err) {
    console.error('Failed to persist academy store:', err);
  }
}

let store: StoreFile = loadStore();

function logActivity(action: string, detail: string): void {
  store.activityLog = store.activityLog ?? [];
  store.activityLog.unshift({
    id: `act_${crypto.randomUUID()}`,
    action: sanitizeText(action, 60),
    detail: sanitizeText(detail, 240),
    createdAt: new Date().toISOString(),
  });
  store.activityLog = store.activityLog.slice(0, 80);
}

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

function verifyTimingSafeString(input: string, expected: string): boolean {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function toPublicProfile(student: StoredStudent): StudentProfile {
  return {
    id: student.id,
    fullName: student.fullName,
    email: student.email,
    institution: student.institution,
    academicLevel: VALID_LEVELS.has(student.academicLevel as AcademicLevel)
      ? student.academicLevel
      : 'L1',
    role: resolveRole(student.email),
    createdAt: student.createdAt,
  };
}

function anonymizeDisplayName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return parts[0] || 'Student';
  return `${parts[0]} ${parts[1][0].toUpperCase()}.`;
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

function isSecureRequest(req: Request): boolean {
  if (req.secure) return true;
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string') {
    return proto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return false;
}

function setSessionCookie(req: Request, res: Response, token: string): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    `Max-Age=${SESSION_TTL_SEC}`,
    'HttpOnly',
    'Path=/',
  ];
  if (isSecureRequest(req)) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req: Request, res: Response): void {
  const parts = [`${SESSION_COOKIE_NAME}=`, 'Max-Age=0', 'HttpOnly', 'Path=/'];
  if (isSecureRequest(req)) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const chunk of header.split(';')) {
    const idx = chunk.indexOf('=');
    if (idx <= 0) continue;
    const key = chunk.slice(0, idx).trim();
    const rawVal = chunk.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(rawVal);
    } catch {
      result[key] = rawVal;
    }
  }
  return result;
}

function verifyCookieCsrf(req: Request): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }
  const xrw = req.headers[CSRF_HEADER_NAME];
  if (typeof xrw === 'string' && xrw === CSRF_HEADER_VALUE) {
    return true;
  }
  const origin = req.headers.origin;
  if (typeof origin === 'string' && origin.length > 0) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      const rawHost =
        (typeof req.headers['x-forwarded-host'] === 'string'
          ? req.headers['x-forwarded-host'].split(',')[0].trim()
          : req.headers.host) || '';
      if (rawHost && originHost === rawHost.toLowerCase()) {
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

function readBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  const token = header.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

function readCookieSessionToken(req: Request): string | null {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE_NAME];
  return typeof token === 'string' && token.length > 0 ? token : null;
}

function getAuthenticatedStudent(req: Request): StoredStudent | null {
  pruneExpiredSessions();
  const bearerToken = readBearerToken(req);
  if (bearerToken) {
    const entry = sessions.get(bearerToken);
    if (!entry) return null;
    const student = store.students.find((s) => s.id === entry.studentId) ?? null;
    if (student) {
      student.role = resolveRole(student.email);
    }
    return student;
  }

  const cookieToken = readCookieSessionToken(req);
  if (!cookieToken) return null;
  if (!verifyCookieCsrf(req)) return null;
  const entry = sessions.get(cookieToken);
  if (!entry) return null;
  const student = store.students.find((s) => s.id === entry.studentId) ?? null;
  if (student) {
    student.role = resolveRole(student.email);
  }
  return student;
}

function isAuthorizedAdmin(req: Request): boolean {
  const student = getAuthenticatedStudent(req);
  if (!student) return false;
  return (
    student.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL &&
    student.role === 'admin' &&
    resolveRole(student.email) === 'admin'
  );
}

function isInternalAdminKeyValid(req: Request): boolean {
  const envKey = process.env.ADMIN_ACCESS_KEY;
  const directKey = req.headers['x-admin-key'];
  return Boolean(
    envKey &&
      envKey.trim().length >= 16 &&
      typeof directKey === 'string' &&
      verifyTimingSafeString(directKey, envKey.trim()),
  );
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

function requireAdmin(req: AuthRequest, res: Response, next: NextFunction): void {
  const student = getAuthenticatedStudent(req);
  if (
    !student ||
    student.email.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL ||
    student.role !== 'admin' ||
    resolveRole(student.email) !== 'admin'
  ) {
    res.status(403).json({ error: 'Administrator authorization required.' });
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

function isSafeHttpUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function getAllFaultScenarios(): FaultScenario[] {
  return [...FAULT_SCENARIOS, ...(store.customScenarios ?? [])];
}

function toPublicQuestion(q: QuizQuestion, shuffleOptions: boolean): PublicQuizQuestion {
  const indices = q.options.map((_, i) => i);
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

function toPublicFaultScenario(s: FaultScenario): PublicFaultScenario {
  const indices = s.options.map((_, i) => i);
  const optionOrder = shuffleArray(indices);
  return {
    id: s.id,
    category: s.category,
    deviceId: s.deviceId,
    difficulty: s.difficulty,
    points: s.points,
    title: s.title,
    context: s.context,
    symptoms: s.symptoms,
    clue: s.clue,
    options: optionOrder.map((origIdx) => s.options[origIdx]),
    optionOrder,
    safetyNote: s.safetyNote,
    isCustom: s.isCustom,
  };
}

function toPublicExamQuestion(q: ExamQuestion): PublicExamQuestion {
  const indices = q.options.map((_, i) => i);
  const optionOrder = q.kind === 'tf' ? indices : shuffleArray(indices);
  return {
    id: q.id,
    level: q.level,
    subject: q.subject,
    kind: q.kind,
    difficulty: q.difficulty,
    points: q.points,
    question: q.question,
    options: optionOrder.map((origIdx) => q.options[origIdx]),
    optionOrder,
  };
}

function computeLeaderboard(currentStudentId?: string): LeaderboardEntry[] {
  const entries = store.students.map((s) => {
    const p = normalizeProgress(s.progress);
    const challengePts = p.challengeResults.reduce((acc, c) => acc + c.pointsEarned, 0);
    const faultPts = (p.faultAttempts ?? [])
      .filter((f) => f.isCorrect)
      .reduce((acc, f) => acc + f.pointsEarned, 0);
    const lessonPts = p.completedLessons.length * 25;
    const examPts = (p.examAttempts ?? []).reduce((acc, e) => acc + Math.round(e.scoreOutOf20 * 5), 0);
    const lab3dPts = (p.explored3DDevices?.length ?? 0) * 15;
    const totalPoints = challengePts + faultPts + lessonPts + examPts + lab3dPts;
    const badges = computeAchievements(p);
    return {
      studentId: s.id,
      displayName: anonymizeDisplayName(s.fullName),
      institution: s.institution || '',
      totalPoints,
      challengesCompleted: p.challengeResults.length,
      badgesCount: badges.length,
      isCurrentStudent: currentStudentId ? s.id === currentStudentId : false,
    };
  });

  entries.sort((a, b) => b.totalPoints - a.totalPoints);
  return entries.slice(0, 15).map((e, idx) => ({
    rank: idx + 1,
    displayName: e.displayName,
    institution: e.institution,
    totalPoints: e.totalPoints,
    challengesCompleted: e.challengesCompleted,
    badgesCount: e.badgesCount,
    isCurrentStudent: e.isCurrentStudent,
  }));
}

function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key.length >= 16 && key !== 'MY_GEMINI_API_KEY');
}

function getAiClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) return null;
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!.trim(),
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export function createApiApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // ---- Public Platform Content (announcements, custom courses, custom docs, research, anonymized leaderboard) ----
  app.get('/api/content/public', (req, res) => {
    const current = getAuthenticatedStudent(req);
    res.json({
      announcements: store.announcements ?? [],
      customCourses: store.customCourses ?? [],
      customDocuments: store.customDocuments ?? [],
      researchAssignments: store.researchAssignments ?? [],
      leaderboard: computeLeaderboard(current?.id),
    });
  });

  // ---- Student Authentication Routes ----
  app.post('/api/auth/register', (req, res) => {
    // Reject any client attempt to self-assign a privileged role
    if (req.body?.role !== undefined && req.body.role !== 'student') {
      res.status(403).json({ error: 'Role assignment is not allowed during registration.' });
      return;
    }

    const fullName = sanitizeText(req.body?.fullName, 100);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const institution = sanitizeText(req.body?.institution, 120);
    const levelRaw = sanitizeText(req.body?.academicLevel, 4).toUpperCase();
    const academicLevel: AcademicLevel = VALID_LEVELS.has(levelRaw as AcademicLevel)
      ? (levelRaw as AcademicLevel)
      : 'L1';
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

    const role = resolveRole(email);
    const { salt, hash } = hashPassword(password);
    const student: StoredStudent = {
      id: `stu_${crypto.randomUUID()}`,
      fullName,
      email,
      institution,
      academicLevel,
      role,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
      progress: emptyProgress(),
    };

    store.students.push(student);
    logActivity('student_registered', `${anonymizeDisplayName(fullName)} (${academicLevel}) joined`);
    saveStore(store);

    const token = createSession(student.id);
    setSessionCookie(req, res, token);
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

    student.role = resolveRole(student.email);
    student.progress = normalizeProgress(student.progress);
    student.progress.achievements = computeAchievements(student.progress);
    const token = createSession(student.id);
    setSessionCookie(req, res, token);
    res.json({
      token,
      student: toPublicProfile(student),
      progress: student.progress,
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    const bearerToken = readBearerToken(req);
    if (bearerToken) {
      sessions.delete(bearerToken);
    }
    const cookieToken = readCookieSessionToken(req);
    if (cookieToken && verifyCookieCsrf(req)) {
      sessions.delete(cookieToken);
    }
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireStudent, (req: AuthRequest, res) => {
    const student = req.student!;
    student.role = resolveRole(student.email);
    student.progress = normalizeProgress(student.progress);
    student.progress.achievements = computeAchievements(student.progress);
    res.json({
      student: toPublicProfile(student),
      progress: student.progress,
    });
  });

  // ---- Student Private Progress & Profile Routes ----
  app.patch('/api/student/profile', requireStudent, (req: AuthRequest, res) => {
    if (
      req.body?.role !== undefined ||
      req.body?.email !== undefined ||
      req.body?.id !== undefined
    ) {
      res.status(403).json({ error: 'Protected account attributes cannot be modified.' });
      return;
    }

    const student = req.student!;
    if (req.body?.academicLevel !== undefined) {
      const levelRaw = sanitizeText(req.body.academicLevel, 4).toUpperCase();
      if (!VALID_LEVELS.has(levelRaw as AcademicLevel)) {
        res.status(400).json({ error: 'Invalid academic level.' });
        return;
      }
      student.academicLevel = levelRaw as AcademicLevel;
    }
    if (req.body?.institution !== undefined) {
      student.institution = sanitizeText(req.body.institution, 120);
    }
    saveStore(store);
    res.json({ student: toPublicProfile(student) });
  });

  app.get('/api/student/progress', requireStudent, (req: AuthRequest, res) => {
    req.student!.progress = normalizeProgress(req.student!.progress);
    req.student!.progress.achievements = computeAchievements(req.student!.progress);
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
    if (idx >= 0) student.progress.favorites.splice(idx, 1);
    else student.progress.favorites.push(deviceId);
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
    student.progress = normalizeProgress(student.progress);
    if (completed) {
      if (!student.progress.completedLessons.includes(deviceId)) {
        student.progress.completedLessons.push(deviceId);
      }
    } else {
      student.progress.completedLessons = student.progress.completedLessons.filter(
        (id) => id !== deviceId,
      );
    }
    student.progress.achievements = computeAchievements(student.progress);
    saveStore(store);
    res.json({
      completedLessons: student.progress.completedLessons,
      achievements: student.progress.achievements,
    });
  });

  app.post('/api/student/flashcard', requireStudent, (req: AuthRequest, res) => {
    const cardId = sanitizeText(req.body?.cardId, 60);
    if (!cardId || !/^[a-z0-9-]+$/i.test(cardId)) {
      res.status(400).json({ error: 'Invalid flashcard ID.' });
      return;
    }
    const student = req.student!;
    const idx = student.progress.flashcardMastered.indexOf(cardId);
    if (idx >= 0) student.progress.flashcardMastered.splice(idx, 1);
    else student.progress.flashcardMastered.push(cardId);
    saveStore(store);
    res.json({ flashcardMastered: student.progress.flashcardMastered });
  });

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
    student.progress.achievements = computeAchievements(student.progress);
    saveStore(store);
    res.json({
      simulatorCompleted: student.progress.simulatorCompleted,
      achievements: student.progress.achievements,
    });
  });

  app.post('/api/student/lab3d', requireStudent, (req: AuthRequest, res) => {
    const deviceId = sanitizeText(req.body?.deviceId, 40) as Lab3DDeviceId;
    if (!VALID_LAB3D_IDS.has(deviceId)) {
      res.status(400).json({ error: 'Invalid 3D device ID.' });
      return;
    }
    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    const set = new Set<Lab3DDeviceId>(student.progress.explored3DDevices ?? []);
    set.add(deviceId);
    student.progress.explored3DDevices = Array.from(set);
    student.progress.achievements = computeAchievements(student.progress);
    saveStore(store);
    res.json({
      explored3DDevices: student.progress.explored3DDevices,
      achievements: student.progress.achievements,
    });
  });

  app.post('/api/student/library-favorite', requireStudent, (req: AuthRequest, res) => {
    const docId = sanitizeText(req.body?.docId, 80);
    if (!docId || !/^[a-z0-9_-]+$/i.test(docId)) {
      res.status(400).json({ error: 'Invalid document ID.' });
      return;
    }
    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    const list = student.progress.libraryFavorites ?? [];
    const idx = list.indexOf(docId);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(docId);
    student.progress.libraryFavorites = list;
    saveStore(store);
    res.json({ libraryFavorites: list });
  });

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
    student.progress.achievements = computeAchievements(student.progress);
    saveStore(store);
    res.json({
      challengeResults: student.progress.challengeResults,
      achievements: student.progress.achievements,
    });
  });

  // ---- Fault Simulation Routes (answers stripped on GET, graded on POST) ----
  app.get('/api/faults', (_req, res) => {
    const scenarios = getAllFaultScenarios().map(toPublicFaultScenario);
    res.json({ scenarios });
  });

  app.post('/api/faults/:scenarioId/submit', (req, res) => {
    const scenarioId = sanitizeText(req.params.scenarioId, 80);
    const scenario = getAllFaultScenarios().find((s) => s.id === scenarioId);
    if (!scenario) {
      res.status(404).json({ error: 'Fault scenario not found.' });
      return;
    }

    const selectedDisplayed = Number(req.body?.selectedIndex);
    let originalSelected = -1;
    if (
      Array.isArray(req.body?.optionOrder) &&
      req.body.optionOrder.length === scenario.options.length &&
      Number.isInteger(selectedDisplayed) &&
      selectedDisplayed >= 0 &&
      selectedDisplayed < req.body.optionOrder.length
    ) {
      const mapped = Number(req.body.optionOrder[selectedDisplayed]);
      if (Number.isInteger(mapped) && mapped >= 0 && mapped < scenario.options.length) {
        originalSelected = mapped;
      }
    } else if (
      Number.isInteger(selectedDisplayed) &&
      selectedDisplayed >= 0 &&
      selectedDisplayed < scenario.options.length
    ) {
      originalSelected = selectedDisplayed;
    }

    const isCorrect = originalSelected === scenario.correctIndex;
    const student = getAuthenticatedStudent(req);

    const attempt: FaultAttemptResult = {
      id: `flt_${crypto.randomUUID()}`,
      scenarioId: scenario.id,
      category: scenario.category,
      difficulty: scenario.difficulty,
      selectedIndex: originalSelected,
      correctIndex: scenario.correctIndex,
      isCorrect,
      pointsEarned: isCorrect ? scenario.points : 0,
      maxPoints: scenario.points,
      explanation: scenario.explanation,
      submittedAt: new Date().toISOString(),
      saved: Boolean(student),
    };

    if (student) {
      student.progress = normalizeProgress(student.progress);
      student.progress.faultAttempts = [attempt, ...(student.progress.faultAttempts ?? [])].slice(
        0,
        60,
      );
      student.progress.achievements = computeAchievements(student.progress);
      saveStore(store);
    }

    res.json({ attempt, achievements: student?.progress.achievements });
  });

  // ---- University Examination Center (L1 / L2 / L3) ----
  app.get('/api/exams/:level', (req, res) => {
    const level = sanitizeText(req.params.level, 8).toUpperCase() as AcademicLevel;
    if (!VALID_LEVELS.has(level)) {
      res.status(404).json({ error: 'Exam level not found.' });
      return;
    }
    const questions = shuffleArray(EXAM_QUESTIONS.filter((q) => q.level === level)).map(
      toPublicExamQuestion,
    );
    res.json({ level, questions });
  });

  app.post('/api/exams/:level/submit', (req, res) => {
    const level = sanitizeText(req.params.level, 8).toUpperCase() as AcademicLevel;
    if (!VALID_LEVELS.has(level)) {
      res.status(404).json({ error: 'Exam level not found.' });
      return;
    }

    const rawAnswers = req.body?.answers;
    if (!Array.isArray(rawAnswers) || rawAnswers.length === 0 || rawAnswers.length > 30) {
      res.status(400).json({ error: 'Invalid exam answers payload.' });
      return;
    }

    const durationSeconds = Math.min(
      Math.max(Math.floor(Number(req.body?.durationSeconds ?? 0)) || 0, 0),
      7200,
    );
    const bank = EXAM_QUESTIONS.filter((q) => q.level === level);
    const questionMap = new Map(bank.map((q) => [q.id, q]));

    const seen = new Set<string>();
    const corrections: ExamCorrectionItem[] = [];
    let correctCount = 0;
    let pointsEarned = 0;
    let maxPoints = 0;

    for (const item of rawAnswers) {
      const questionId = sanitizeText(item?.questionId, 40);
      if (!questionId || seen.has(questionId)) continue;
      const question = questionMap.get(questionId);
      if (!question) continue;
      seen.add(questionId);

      const selectedDisplayed = Number(item?.selectedIndex);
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
      maxPoints += question.points;
      if (isCorrect) {
        correctCount += 1;
        pointsEarned += question.points;
      }

      corrections.push({
        questionId: question.id,
        subject: question.subject,
        kind: question.kind,
        difficulty: question.difficulty,
        question: question.question,
        options: question.options,
        selectedIndex: originalSelected,
        correctIndex: question.correctIndex,
        isCorrect,
        pointsEarned: isCorrect ? question.points : 0,
        maxPoints: question.points,
        explanation: question.explanation,
      });
    }

    if (corrections.length === 0 || maxPoints === 0) {
      res.status(400).json({ error: 'No valid exam questions matched.' });
      return;
    }

    const scoreOutOf20 = Math.round((pointsEarned / maxPoints) * 20 * 100) / 100;
    const percentage = Math.round((pointsEarned / maxPoints) * 100);
    const passed = scoreOutOf20 >= 10;
    const student = getAuthenticatedStudent(req);

    const attempt: ExamAttemptResult = {
      id: `exm_${crypto.randomUUID()}`,
      level,
      submittedAt: new Date().toISOString(),
      durationSeconds,
      totalQuestions: corrections.length,
      correctCount,
      pointsEarned,
      maxPoints,
      scoreOutOf20,
      percentage,
      passed,
      saved: Boolean(student),
      corrections,
    };

    if (student) {
      student.progress = normalizeProgress(student.progress);
      student.progress.examAttempts = [attempt, ...(student.progress.examAttempts ?? [])].slice(
        0,
        40,
      );
      student.progress.achievements = computeAchievements(student.progress);
      saveStore(store);
    }

    res.json({ attempt, achievements: student?.progress.achievements });
  });

  // ---- Server-Verified Digital Certificates ----
  app.post('/api/certificates/issue', requireStudent, (req: AuthRequest, res) => {
    const deviceId = sanitizeText(req.body?.deviceId, 40);
    const device = getDeviceById(deviceId);
    if (!device) {
      res.status(404).json({ error: 'Device module not found.' });
      return;
    }

    const student = req.student!;
    student.progress = normalizeProgress(student.progress);
    const lessonDone = student.progress.completedLessons.includes(deviceId);
    const deviceAttempts = student.progress.attempts.filter((a) => a.deviceId === deviceId);
    const bestScore =
      deviceAttempts.length > 0 ? Math.max(...deviceAttempts.map((a) => a.scoreOutOf20)) : null;
    const quizPassed = bestScore !== null && bestScore >= 10;

    if (!lessonDone && !quizPassed) {
      res.status(403).json({
        error:
          'Complete this lesson or pass its quiz (≥ 10/20) before generating a verified certificate.',
      });
      return;
    }

    store.certificates = store.certificates ?? [];
    const existing = store.certificates.find(
      (c) => c.studentId === student.id && c.deviceId === deviceId,
    );
    if (existing) {
      if (bestScore !== null && (existing.scoreOutOf20 === null || bestScore > existing.scoreOutOf20)) {
        existing.scoreOutOf20 = bestScore;
        existing.verifiedBy = lessonDone && quizPassed ? 'both' : quizPassed ? 'quiz-pass' : 'lesson-completion';
        saveStore(store);
      }
      res.json({ certificate: existing });
      return;
    }

    const hashPart = crypto
      .createHash('sha256')
      .update(`${student.id}:${deviceId}:${Date.now()}`)
      .digest('hex')
      .slice(0, 8)
      .toUpperCase();
    const reference = `MDA-${hashPart.slice(0, 4)}-${hashPart.slice(4, 8)}`;

    const cert: IssuedCertificate = {
      reference,
      studentId: student.id,
      studentName: student.fullName,
      deviceId,
      courseTitle: device.title,
      scoreOutOf20: bestScore,
      issuedAt: new Date().toISOString(),
      verifiedBy: lessonDone && quizPassed ? 'both' : quizPassed ? 'quiz-pass' : 'lesson-completion',
    };

    store.certificates.push(cert);
    student.progress.issuedCertificates = [
      cert,
      ...(student.progress.issuedCertificates ?? []).filter((c) => c.deviceId !== deviceId),
    ];
    logActivity('certificate_issued', `${reference} issued for ${device.code}`);
    saveStore(store);
    res.status(201).json({ certificate: cert });
  });

  app.get('/api/certificates/verify/:reference', (req, res) => {
    const reference = sanitizeText(req.params.reference, 30).toUpperCase();
    const cert = (store.certificates ?? []).find((c) => c.reference === reference);
    if (!cert) {
      res.status(404).json({ valid: false, error: 'Certificate reference not found.' });
      return;
    }
    res.json({
      valid: true,
      certificate: {
        reference: cert.reference,
        studentName: cert.studentName,
        courseTitle: cert.courseTitle,
        scoreOutOf20: cert.scoreOutOf20,
        issuedAt: cert.issuedAt,
        verifiedBy: cert.verifiedBy,
      },
    });
  });

  // ---- AI Biomedical Tutor (Server-Side Gemini Interactions API) ----
  app.get('/api/tutor/status', (_req, res) => {
    res.json({
      configured: isGeminiConfigured(),
      model: 'gemini-helium',
    });
  });

  app.post('/api/tutor/chat', async (req, res) => {
    const message = sanitizeText(req.body?.message, 1500);
    const levelRaw = sanitizeText(req.body?.level, 4).toUpperCase();
    const level: AcademicLevel = VALID_LEVELS.has(levelRaw as AcademicLevel)
      ? (levelRaw as AcademicLevel)
      : 'L2';
    const langRaw = sanitizeText(req.body?.lang, 4);
    const lang: Language = langRaw === 'ar' || langRaw === 'en' ? langRaw : 'fr';

    if (message.length < 2) {
      res.status(400).json({ error: 'Please enter a valid question.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        configured: false,
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const langInstruction =
      lang === 'ar'
        ? 'Respond clearly in Arabic (using standard technical abbreviations such as ECG, MRI, CT, CMRR, SpO2).'
        : lang === 'en'
          ? 'Respond clearly in English.'
          : 'Respond clearly in French.';

    const systemInstruction = [
      'You are an academic biomedical engineering professor inside MedDevice Academy.',
      `Tailor depth to university level ${level} (L1 = fundamentals, L2 = instrumentation & signals, L3 = advanced physics, QA & standards, M1 = master-level instrumentation, DSP, healthcare AI, biomechanics & reliability, M2 = specialized research, medical deep learning, surgical robotics, MDR/IEC 62304 design & clinical engineering).`,
      langInstruction,
      'Be accurate, concise, structured with short bullets when helpful, and strictly educational.',
      'Never give real-world clinical patient treatment advice, drug dosing, or unsafe live-equipment repair instructions.',
      'When explaining quiz errors or calculations, show the step-by-step formula clearly.',
    ].join(' ');

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: message,
        system_instruction: systemInstruction,
        store: false,
      });

      const reply =
        (interaction as { output_text?: string }).output_text?.trim() ||
        '';

      if (!reply) {
        res.status(502).json({ error: 'Empty response from AI tutor model.' });
        return;
      }

      res.json({
        reply,
        model: 'gemini-helium',
        configured: true,
      });
    } catch (err) {
      console.error('AI tutor error:', err);
      res.status(502).json({
        configured: true,
        error: 'Unable to reach AI tutor service. Please try again later.',
      });
    }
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
      if (filtered.length > 0) questions = filtered;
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
      student.progress.achievements = computeAchievements(student.progress);
      saveStore(store);
    }

    res.json({ attempt, achievements: student?.progress.achievements });
  });

  // ---- Server-Protected Exclusive Administration Routes ----
  app.get('/api/admin/status', (req, res) => {
    const authorized = isAuthorizedAdmin(req);
    res.json({
      configured: true,
      authenticated: authorized,
      authorized,
    });
  });

  app.get('/api/admin/overview', requireAdmin, (_req, res) => {
    const allAttempts = store.students.flatMap((s) => s.progress.attempts ?? []);
    const avgScore =
      allAttempts.length > 0
        ? Math.round(
            (allAttempts.reduce((acc, a) => acc + a.scoreOutOf20, 0) / allAttempts.length) * 100,
          ) / 100
        : 0;
    const levelStats: Record<AcademicLevel, number> = { L1: 0, L2: 0, L3: 0, M1: 0, M2: 0 };
    for (const s of store.students) {
      const lvl: AcademicLevel = VALID_LEVELS.has(s.academicLevel as AcademicLevel)
        ? (s.academicLevel as AcademicLevel)
        : 'L1';
      levelStats[lvl] += 1;
    }
    res.json({
      stats: {
        studentCount: store.students.length,
        totalQuizAttempts: allAttempts.length,
        averageQuizScore: avgScore,
        totalExamAttempts: store.students.reduce(
          (acc, s) => acc + (s.progress.examAttempts?.length ?? 0),
          0,
        ),
        totalFaultAttempts: store.students.reduce(
          (acc, s) => acc + (s.progress.faultAttempts?.length ?? 0),
          0,
        ),
        challengeCompletionsCount: store.students.reduce(
          (acc, s) => acc + (s.progress.challengeResults?.length ?? 0),
          0,
        ),
        totalCertificates: (store.certificates ?? []).length,
        customCoursesCount: (store.customCourses ?? []).length,
        customDocumentsCount: (store.customDocuments ?? []).length,
        customScenariosCount: (store.customScenarios ?? []).length,
        researchAssignmentsCount: (store.researchAssignments ?? []).length,
        announcementsCount: (store.announcements ?? []).length,
      },
      levelStats,
      customCourses: store.customCourses ?? [],
      customDocuments: store.customDocuments ?? [],
      customScenarios: store.customScenarios ?? [],
      researchAssignments: store.researchAssignments ?? [],
      announcements: store.announcements ?? [],
      activityLog: store.activityLog ?? [],
    });
  });

  app.get('/api/admin/students', requireAdmin, (_req, res) => {
    // Strictly redact passwordHash & passwordSalt
    const students = store.students.map((s) => {
      const p = normalizeProgress(s.progress);
      return {
        id: s.id,
        fullName: s.fullName,
        email: s.email,
        institution: s.institution,
        role: resolveRole(s.email),
        academicLevel: VALID_LEVELS.has(s.academicLevel as AcademicLevel)
          ? s.academicLevel
          : 'L1',
        createdAt: s.createdAt,
        completedLessonsCount: p.completedLessons.length,
        attemptsCount: p.attempts.length,
        examsCount: p.examAttempts?.length ?? 0,
        challengesCount: p.challengeResults.length,
        certificatesCount: p.issuedCertificates?.length ?? 0,
      };
    });
    res.json({ students });
  });

  app.delete('/api/admin/students/:id', requireAdmin, (req: AuthRequest, res) => {
    const id = sanitizeText(req.params.id, 80);
    const target = store.students.find((s) => s.id === id);
    if (!target) {
      res.status(404).json({ error: 'Student not found.' });
      return;
    }
    if (
      target.id === req.student?.id ||
      target.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL
    ) {
      res.status(400).json({ error: 'Cannot delete the authorized administrator account.' });
      return;
    }
    store.students = store.students.filter((s) => s.id !== id);
    for (const [token, entry] of sessions.entries()) {
      if (entry.studentId === id) sessions.delete(token);
    }
    logActivity('student_deleted', `Removed student account ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.get('/api/admin/certificates', requireAdmin, (_req, res) => {
    const certificates = [...(store.certificates ?? [])].sort(
      (a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime(),
    );
    res.json({ certificates });
  });

  app.delete('/api/admin/certificates/:reference', requireAdmin, (req, res) => {
    const reference = sanitizeText(req.params.reference, 30).toUpperCase();
    const before = (store.certificates ?? []).length;
    store.certificates = (store.certificates ?? []).filter((c) => c.reference !== reference);
    if (store.certificates.length === before) {
      res.status(404).json({ error: 'Certificate not found.' });
      return;
    }
    for (const student of store.students) {
      if (Array.isArray(student.progress.issuedCertificates)) {
        student.progress.issuedCertificates = student.progress.issuedCertificates.filter(
          (c) => c.reference !== reference,
        );
      }
    }
    logActivity('certificate_revoked', `Revoked certificate ${reference}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/courses', requireAdmin, (req, res) => {
    const code = sanitizeText(req.body?.code, 30) || `CST-${Date.now().toString().slice(-4)}`;
    const titleText = sanitizeText(req.body?.title, 160);
    const summaryText = sanitizeText(req.body?.summary, 600);
    const principleText = sanitizeText(req.body?.operatingPrinciple, 1200);
    const safetyText = sanitizeText(req.body?.safetyNote, 400);
    const levelRaw = sanitizeText(req.body?.level, 4).toUpperCase();
    const level: AcademicLevel = VALID_LEVELS.has(levelRaw as AcademicLevel)
      ? (levelRaw as AcademicLevel)
      : 'L1';
    const categoryRaw = sanitizeText(req.body?.category, 30);
    const allowedCats = new Set([
      'imaging',
      'cardiology',
      'life-support',
      'diagnostics',
      'laboratory-surgery',
    ]);
    const category = (allowedCats.has(categoryRaw) ? categoryRaw : 'diagnostics') as CustomCourseItem['category'];

    if (titleText.length < 3 || summaryText.length < 5) {
      res.status(400).json({ error: 'Course title and summary are required.' });
      return;
    }

    const now = new Date().toISOString();
    const course: CustomCourseItem = {
      id: `crs_${crypto.randomUUID()}`,
      code,
      category,
      level,
      title: { fr: titleText, ar: titleText, en: titleText },
      summary: { fr: summaryText, ar: summaryText, en: summaryText },
      operatingPrinciple: {
        fr: principleText || summaryText,
        ar: principleText || summaryText,
        en: principleText || summaryText,
      },
      safetyNote: {
        fr: safetyText || 'Usage pédagogique uniquement.',
        ar: safetyText || 'للاستخدام التعليمي فقط.',
        en: safetyText || 'For educational use only.',
      },
      createdAt: now,
      updatedAt: now,
    };

    store.customCourses = [course, ...(store.customCourses ?? [])];
    logActivity('course_created', `Added custom course ${course.code}`);
    saveStore(store);
    res.status(201).json({ course });
  });

  app.patch('/api/admin/courses/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const course = (store.customCourses ?? []).find((c) => c.id === id);
    if (!course) {
      res.status(404).json({ error: 'Course not found.' });
      return;
    }
    let updated = false;
    if (req.body?.level !== undefined) {
      const levelRaw = sanitizeText(req.body.level, 4).toUpperCase();
      if (!VALID_LEVELS.has(levelRaw as AcademicLevel)) {
        res.status(400).json({ error: 'Invalid academic level.' });
        return;
      }
      course.level = levelRaw as AcademicLevel;
      updated = true;
    }
    if (req.body?.title !== undefined) {
      const titleText = sanitizeText(req.body.title, 160);
      if (titleText.length < 3) {
        res.status(400).json({ error: 'Course title must be at least 3 characters.' });
        return;
      }
      course.title = { fr: titleText, ar: titleText, en: titleText };
      updated = true;
    }
    if (req.body?.summary !== undefined) {
      const summaryText = sanitizeText(req.body.summary, 600);
      if (summaryText.length < 5) {
        res.status(400).json({ error: 'Course summary must be at least 5 characters.' });
        return;
      }
      course.summary = { fr: summaryText, ar: summaryText, en: summaryText };
      updated = true;
    }
    if (!updated) {
      res.status(400).json({ error: 'No valid fields provided for update.' });
      return;
    }
    course.updatedAt = new Date().toISOString();
    logActivity('course_updated', `Updated ${course.code} (${course.level})`);
    saveStore(store);
    res.json({ course });
  });

  app.delete('/api/admin/courses/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    const before = (store.customCourses ?? []).length;
    store.customCourses = (store.customCourses ?? []).filter((c) => c.id !== id);
    if (store.customCourses.length === before) {
      res.status(404).json({ error: 'Course not found.' });
      return;
    }
    logActivity('course_deleted', `Deleted custom course ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/research', requireAdmin, (req, res) => {
    const titleText = sanitizeText(req.body?.title, 180);
    const descText = sanitizeText(req.body?.description, 700);
    const deliverableText = sanitizeText(req.body?.deliverable, 300);
    const code = sanitizeText(req.body?.code, 30) || `RES-${Date.now().toString().slice(-4)}`;
    const levelRaw = sanitizeText(req.body?.level, 4).toUpperCase();
    const level: AcademicLevel = VALID_LEVELS.has(levelRaw as AcademicLevel)
      ? (levelRaw as AcademicLevel)
      : 'M2';

    if (titleText.length < 3 || descText.length < 5) {
      res.status(400).json({ error: 'Research title and description are required.' });
      return;
    }

    const item: ResearchAssignmentItem = {
      id: `res_${crypto.randomUUID().slice(0, 8)}`,
      level,
      code,
      title: { fr: titleText, ar: titleText, en: titleText },
      description: { fr: descText, ar: descText, en: descText },
      deliverable: {
        fr: deliverableText || 'Rapport technique / présentation',
        ar: deliverableText || 'تقرير تقني / عرض تقديمي',
        en: deliverableText || 'Technical report / presentation',
      },
      createdAt: new Date().toISOString(),
    };

    store.researchAssignments = [item, ...(store.researchAssignments ?? [])];
    logActivity('research_added', `Published ${item.level} assignment ${item.code}`);
    saveStore(store);
    res.status(201).json({ assignment: item });
  });

  app.delete('/api/admin/research/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    store.researchAssignments = (store.researchAssignments ?? []).filter((r) => r.id !== id);
    logActivity('research_deleted', `Removed research assignment ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/documents', requireAdmin, (req, res) => {
    const titleText = sanitizeText(req.body?.title, 180);
    const descText = sanitizeText(req.body?.description, 600);
    const code = sanitizeText(req.body?.code, 30) || `DOC-${Date.now().toString().slice(-4)}`;
    const author = sanitizeText(req.body?.author, 100) || 'MedDevice Academy Admin';
    const externalUrl = sanitizeText(req.body?.externalUrl, 400);
    const categoryRaw = sanitizeText(req.body?.category, 30);
    const allowedCats = new Set([
      'summary',
      'standards',
      'diagram-guide',
      'formulas',
      'study-guide',
      'safety',
    ]);
    const category = (allowedCats.has(categoryRaw) ? categoryRaw : 'study-guide') as LibraryDocument['category'];

    if (titleText.length < 3 || descText.length < 5) {
      res.status(400).json({ error: 'Title and description are required.' });
      return;
    }
    if (externalUrl && !isSafeHttpUrl(externalUrl)) {
      res.status(400).json({ error: 'Only http:// and https:// links are allowed.' });
      return;
    }

    const doc: LibraryDocument = {
      id: `doc_${crypto.randomUUID().slice(0, 8)}`,
      category,
      code,
      title: { fr: titleText, ar: titleText, en: titleText },
      description: { fr: descText, ar: descText, en: descText },
      author,
      updatedAt: new Date().toISOString().slice(0, 10),
      tags: ['custom', category],
      externalUrl: externalUrl || undefined,
      sections: [
        {
          heading: { fr: 'Contenu', ar: 'المحتوى', en: 'Content' },
          bullets: [{ fr: descText, ar: descText, en: descText }],
        },
      ],
      isCustom: true,
    };

    store.customDocuments = [doc, ...(store.customDocuments ?? [])];
    logActivity('document_added', `Added library doc ${doc.code}`);
    saveStore(store);
    res.status(201).json({ document: doc });
  });

  app.delete('/api/admin/documents/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    store.customDocuments = (store.customDocuments ?? []).filter((d) => d.id !== id);
    logActivity('document_deleted', `Removed library doc ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/scenarios', requireAdmin, (req, res) => {
    const titleText = sanitizeText(req.body?.title, 180);
    const contextText = sanitizeText(req.body?.context, 500);
    const clueText = sanitizeText(req.body?.clue, 300);
    const explanationText = sanitizeText(req.body?.explanation, 500);
    const categoryRaw = sanitizeText(req.body?.category, 30) as FaultCategory;
    const category: FaultCategory = VALID_FAULT_CATEGORIES.has(categoryRaw)
      ? categoryRaw
      : 'ecg-signal';
    const rawOptions = Array.isArray(req.body?.options)
      ? req.body.options.map((o: unknown) => sanitizeText(o, 220)).filter((o: string) => o.length > 0)
      : [];
    const correctIndex = Math.max(0, Math.min(Number(req.body?.correctIndex ?? 0), rawOptions.length - 1));

    if (titleText.length < 3 || contextText.length < 5 || rawOptions.length < 2) {
      res.status(400).json({ error: 'Title, context, and at least 2 options are required.' });
      return;
    }

    const scenario: FaultScenario = {
      id: `flt_cst_${crypto.randomUUID().slice(0, 8)}`,
      category,
      deviceId: 'ecg',
      difficulty: 'medium',
      points: 25,
      title: { fr: titleText, ar: titleText, en: titleText },
      context: { fr: contextText, ar: contextText, en: contextText },
      symptoms: [{ fr: contextText.slice(0, 120), ar: contextText.slice(0, 120), en: contextText.slice(0, 120) }],
      clue: { fr: clueText || titleText, ar: clueText || titleText, en: clueText || titleText },
      options: rawOptions.map((o: string) => ({ fr: o, ar: o, en: o })),
      correctIndex,
      explanation: {
        fr: explanationText || 'Scénario éducatif ajouté par l’administration.',
        ar: explanationText || 'سيناريو تعليمي أضيف من الإدارة.',
        en: explanationText || 'Educational scenario published by admin.',
      },
      safetyNote: {
        fr: 'Scénario éducatif fictif uniquement.',
        ar: 'سيناريو تعليمي افتراضي فقط.',
        en: 'Fictional educational scenario only.',
      },
      isCustom: true,
    };

    store.customScenarios = [scenario, ...(store.customScenarios ?? [])];
    logActivity('scenario_added', `Published fault scenario ${scenario.id}`);
    saveStore(store);
    res.status(201).json({ scenario });
  });

  app.delete('/api/admin/scenarios/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    store.customScenarios = (store.customScenarios ?? []).filter((s) => s.id !== id);
    logActivity('scenario_deleted', `Deleted scenario ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/announcements', requireAdmin, (req, res) => {
    const titleText = sanitizeText(req.body?.title, 160);
    const bodyText = sanitizeText(req.body?.body, 500);
    const sevRaw = sanitizeText(req.body?.severity, 16);
    const severity: AnnouncementItem['severity'] =
      sevRaw === 'update' || sevRaw === 'exam' ? sevRaw : 'info';

    if (titleText.length < 3 || bodyText.length < 5) {
      res.status(400).json({ error: 'Announcement title and body are required.' });
      return;
    }

    const ann: AnnouncementItem = {
      id: `ann_${crypto.randomUUID().slice(0, 8)}`,
      title: { fr: titleText, ar: titleText, en: titleText },
      body: { fr: bodyText, ar: bodyText, en: bodyText },
      severity,
      createdAt: new Date().toISOString(),
    };

    store.announcements = [ann, ...(store.announcements ?? [])].slice(0, 20);
    logActivity('announcement_posted', titleText);
    saveStore(store);
    res.status(201).json({ announcement: ann });
  });

  app.delete('/api/admin/announcements/:id', requireAdmin, (req, res) => {
    const id = sanitizeText(req.params.id, 80);
    store.announcements = (store.announcements ?? []).filter((a) => a.id !== id);
    logActivity('announcement_deleted', `Deleted announcement ${id}`);
    saveStore(store);
    res.json({ ok: true });
  });

  // ---- Backwards-compatible internal overview route ----
  app.get('/api/internal/overview', (req, res) => {
    if (!isAuthorizedAdmin(req) && !isInternalAdminKeyValid(req)) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
    res.json({
      studentCount: store.students.length,
      totalQuizAttempts: store.students.reduce((sum, s) => sum + s.progress.attempts.length, 0),
    });
  });

  // Always return JSON for unmatched API routes or unexpected API errors
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api')) {
      console.error('API error:', err);
      res.status(500).json({ error: 'Internal server error.' });
      return;
    }
    next(err);
  });

  return app;
}

async function startServer(): Promise<void> {
  const app = createApiApp();

  // ---- Frontend Serving ----
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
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

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Server startup failed:', err);
    process.exit(1);
  });
}

const appInstance = process.env.VERCEL ? createApiApp() : undefined;
export default appInstance;
