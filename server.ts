import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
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

/**
 * Non-auth platform content store (announcements, custom courses/docs/scenarios/research,
 * activity log). Student authentication, passwords, profiles, and sessions are handled
 * exclusively by Supabase Auth + Supabase PostgreSQL.
 */
interface StoreFile {
  announcements?: AnnouncementItem[];
  customCourses?: CustomCourseItem[];
  customDocuments?: LibraryDocument[];
  customScenarios?: FaultScenario[];
  researchAssignments?: ResearchAssignmentItem[];
  certificates?: IssuedCertificate[];
  activityLog?: AdminActivityItem[];
  // Legacy keys preserved on disk untouched if present (never used for authentication)
  students?: unknown[];
  adminConfig?: unknown;
}

interface SupabaseConfig {
  url: string;
  publicKey: string;
  serviceRoleKey: string;
}

interface AuthContext {
  user: User;
  userId: string;
  email: string;
  accessToken: string;
  dbClient: SupabaseClient;
  dbRole: UserRole;
  profile: StudentProfile;
}

interface AuthRequest extends Request {
  auth?: AuthContext;
}

interface ProgressRow {
  student_id: string;
  favorites?: string[] | null;
  recently_viewed?: string[] | null;
  completed_lessons?: string[] | null;
  flashcard_mastered?: string[] | null;
  simulator_completed?: SimulatorId[] | null;
  explored_3d_devices?: Lab3DDeviceId[] | null;
  library_favorites?: string[] | null;
}

interface ProfileRow {
  id: string;
  email?: string | null;
  full_name?: string | null;
  institution?: string | null;
  role?: string | null;
  academic_level?: string | null;
  created_at?: string | null;
}

interface StudentAnswerRow {
  id: string;
  student_id: string;
  device_id: string;
  score_out_of_20: number | string;
  percentage: number | string;
  passed: boolean;
  duration_seconds?: number | null;
  corrections_json?: QuizQuestionCorrection[] | null;
  submitted_at: string;
}

interface ExamAttemptRow {
  id: string;
  student_id: string;
  level: string;
  score_out_of_20: number | string;
  points_earned: number | string;
  max_points: number | string;
  passed: boolean;
  duration_seconds?: number | null;
  corrections_json?: ExamCorrectionItem[] | null;
  submitted_at: string;
}

interface FaultSimulationRow {
  id: string;
  student_id: string;
  scenario_id: string;
  category: string;
  is_correct: boolean;
  points_earned: number | string;
  submitted_at: string;
}

interface ChallengeSubmissionRow {
  student_id: string;
  challenge_id: string;
  points_earned: number | string;
  max_points: number | string;
  completed_at: string;
}

interface CertificateRow {
  reference: string;
  student_id?: string;
  student_name: string;
  device_id?: string;
  course_title_json: IssuedCertificate['courseTitle'];
  score_out_of_20: number | string | null;
  verified_by: IssuedCertificate['verifiedBy'];
  issued_at: string;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'meddevice-academy-data')
  : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'academy-store.json');

const ACCESS_COOKIE_NAME = 'mda_access_token';
const REFRESH_COOKIE_NAME = 'mda_refresh_token';
const REFRESH_COOKIE_MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days
const CSRF_HEADER_NAME = 'x-requested-with';
const CSRF_HEADER_VALUE = 'MedDeviceAcademy';
const AUTHORIZED_ADMIN_EMAIL = 'youceffares500@gmail.com';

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

function stripWrappingQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizeSupabaseUrl(raw: string): string {
  const cleaned = stripWrappingQuotes(raw).replace(/\/+$/, '');
  if (!cleaned) return '';
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    const protocol =
      parsed.hostname.endsWith('.supabase.co') && parsed.protocol === 'http:'
        ? 'https:'
        : parsed.protocol;
    // Strip accidental subpaths such as /rest/v1, /auth/v1, /storage/v1, /graphql/v1, or query strings
    return `${protocol}//${parsed.host}`;
  } catch {
    return '';
  }
}

function getSupabaseConfig(): SupabaseConfig {
  const url = normalizeSupabaseUrl(
    process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '',
  );
  const publicKey = stripWrappingQuotes(
    process.env.SUPABASE_ANON_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
      '',
  );
  const serviceRoleKey = stripWrappingQuotes(process.env.SUPABASE_SERVICE_ROLE_KEY || '');
  return { url, publicKey, serviceRoleKey };
}

function isSupabaseAuthConfigured(): boolean {
  const { url, publicKey } = getSupabaseConfig();
  return Boolean(url && publicKey && /^https?:\/\//i.test(url));
}

function createSupabaseClient(accessToken?: string): SupabaseClient {
  const { url, publicKey } = getSupabaseConfig();
  return createClient(url, publicKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
    ...(accessToken
      ? {
          global: {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        }
      : {}),
  });
}

function createSupabaseServiceClient(): SupabaseClient | null {
  const { url, serviceRoleKey } = getSupabaseConfig();
  if (!url || !serviceRoleKey || !/^https?:\/\//i.test(url)) return null;
  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}

function isMissingColumnError(err: { code?: string; message?: string } | null | undefined, col: string): boolean {
  if (!err) return false;
  if (err.code === '42703') return true;
  const msg = (err.message || '').toLowerCase();
  return msg.includes(col.toLowerCase()) && (msg.includes('column') || msg.includes('schema cache'));
}

function isMissingTableError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  if (err.code === '42P01' || err.code === 'PGRST205') return true;
  const msg = (err.message || '').toLowerCase();
  return msg.includes('does not exist') || msg.includes('schema cache');
}

function resolveRole(email: string): UserRole {
  return email.trim().toLowerCase() === AUTHORIZED_ADMIN_EMAIL ? 'admin' : 'student';
}

function isAuthorizedAdminContext(ctx: AuthContext | null | undefined): boolean {
  if (!ctx) return false;
  return (
    ctx.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL &&
    resolveRole(ctx.email) === 'admin' &&
    ctx.dbRole === 'admin'
  );
}

function mapSupabaseAuthError(
  err: { message?: string; status?: number; code?: string } | null | undefined,
  mode: 'register' | 'login',
): { status: number; code: string; error: string } {
  const rawCode = (err?.code || '').toLowerCase();
  const rawMsg = (err?.message || '').toLowerCase();

  if (
    rawCode === 'email_not_confirmed' ||
    rawMsg.includes('email not confirmed')
  ) {
    return {
      status: 403,
      code: 'EMAIL_NOT_CONFIRMED',
      error: 'Please confirm your email address before signing in. Check your inbox (and spam folder).',
    };
  }

  if (
    rawCode === 'user_already_exists' ||
    rawCode === 'email_exists' ||
    rawMsg.includes('already registered') ||
    rawMsg.includes('already exists') ||
    rawMsg.includes('duplicate key')
  ) {
    return {
      status: 409,
      code: 'EMAIL_ALREADY_EXISTS',
      error: 'An account with this email already exists. Please sign in instead.',
    };
  }

  if (
    rawCode === 'weak_password' ||
    rawMsg.includes('password should be at least') ||
    rawMsg.includes('weak password')
  ) {
    return {
      status: 400,
      code: 'WEAK_PASSWORD',
      error: err?.message || 'Password is too weak. Use at least 8 characters.',
    };
  }

  if (
    rawCode === 'over_email_send_rate_limit' ||
    rawMsg.includes('email rate limit')
  ) {
    return {
      status: 429,
      code: 'EMAIL_RATE_LIMITED',
      error:
        'The email verification quota has been temporarily reached. Please try again later or ask the administrator to enable instant signup / custom SMTP.',
    };
  }

  if (
    rawCode === 'over_request_rate_limit' ||
    rawMsg.includes('rate limit') ||
    err?.status === 429
  ) {
    return {
      status: 429,
      code: 'RATE_LIMITED',
      error: 'Too many authentication attempts. Please wait a few minutes and try again.',
    };
  }

  if (
    rawCode === 'invalid_credentials' ||
    rawMsg.includes('invalid login credentials') ||
    rawMsg.includes('invalid email or password')
  ) {
    return {
      status: 401,
      code: 'INVALID_CREDENTIALS',
      error: 'Invalid email or password. Make sure you confirmed your email and used the correct password.',
    };
  }

  if (rawCode === 'validation_failed' || rawMsg.includes('unable to validate email')) {
    return {
      status: 400,
      code: 'INVALID_EMAIL',
      error: 'Please provide a valid email address.',
    };
  }

  if (rawCode === 'signup_disabled' || rawMsg.includes('signups not allowed')) {
    return {
      status: 403,
      code: 'SIGNUP_DISABLED',
      error: 'New registrations are currently disabled in Supabase Authentication settings.',
    };
  }

  const fallbackStatus =
    typeof err?.status === 'number' && err.status >= 400 && err.status < 600 ? err.status : 502;
  return {
    status: fallbackStatus,
    code: rawCode ? rawCode.toUpperCase() : 'SUPABASE_AUTH_ERROR',
    error:
      sanitizeText(err?.message, 220) ||
      (mode === 'register'
        ? 'Unable to create account with Supabase Authentication.'
        : 'Unable to sign in with Supabase Authentication.'),
  };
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
    return {
      // Preserve any legacy fields untouched when re-saving non-auth content
      students: Array.isArray(parsed.students) ? parsed.students : undefined,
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
    console.error('Failed to read academy content store:', err);
    return {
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
    console.error('Failed to persist academy content store:', err);
  }
}

const store: StoreFile = loadStore();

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

function verifyTimingSafeString(input: string, expected: string): boolean {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function anonymizeDisplayName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return parts[0] || 'Student';
  return `${parts[0]} ${parts[1][0].toUpperCase()}.`;
}

function isSecureRequest(req: Request): boolean {
  if (req.secure) return true;
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string') {
    return proto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return false;
}

function buildCookieString(req: Request, name: string, value: string, maxAgeSec: number): string {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Max-Age=${maxAgeSec}`, 'HttpOnly', 'Path=/'];
  if (isSecureRequest(req)) {
    parts.push('Secure', 'SameSite=None', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  return parts.join('; ');
}

function setAuthCookies(
  req: Request,
  res: Response,
  session: { access_token: string; refresh_token: string; expires_in?: number },
): void {
  const accessMaxAge =
    typeof session.expires_in === 'number' && session.expires_in > 0
      ? Math.floor(session.expires_in)
      : 3600;
  res.setHeader('Set-Cookie', [
    buildCookieString(req, ACCESS_COOKIE_NAME, session.access_token, accessMaxAge),
    buildCookieString(req, REFRESH_COOKIE_NAME, session.refresh_token, REFRESH_COOKIE_MAX_AGE_SEC),
  ]);
}

function clearAuthCookies(req: Request, res: Response): void {
  res.setHeader('Set-Cookie', [
    buildCookieString(req, ACCESS_COOKIE_NAME, '', 0),
    buildCookieString(req, REFRESH_COOKIE_NAME, '', 0),
  ]);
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

function readAuthCookies(req: Request): { accessToken: string | null; refreshToken: string | null } {
  const cookies = parseCookies(req);
  const accessToken =
    typeof cookies[ACCESS_COOKIE_NAME] === 'string' && cookies[ACCESS_COOKIE_NAME].length > 0
      ? cookies[ACCESS_COOKIE_NAME]
      : null;
  const refreshToken =
    typeof cookies[REFRESH_COOKIE_NAME] === 'string' && cookies[REFRESH_COOKIE_NAME].length > 0
      ? cookies[REFRESH_COOKIE_NAME]
      : null;
  return { accessToken, refreshToken };
}

function normalizeAcademicLevel(raw: unknown): AcademicLevel {
  const val = sanitizeText(raw, 4).toUpperCase();
  return VALID_LEVELS.has(val as AcademicLevel) ? (val as AcademicLevel) : 'L1';
}

function toStudentProfileFromSources(user: User, row: ProfileRow | null): StudentProfile {
  const email = (user.email || row?.email || '').trim().toLowerCase();
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    sanitizeText(row?.full_name, 100) ||
    sanitizeText(meta.full_name, 100) ||
    email.split('@')[0] ||
    'Student';
  const institution =
    sanitizeText(row?.institution, 120) || sanitizeText(meta.institution, 120) || '';
  const academicLevel = normalizeAcademicLevel(row?.academic_level ?? meta.academic_level);
  const dbRole: UserRole = row?.role === 'admin' && resolveRole(email) === 'admin' ? 'admin' : 'student';

  return {
    id: user.id,
    fullName,
    email,
    institution,
    academicLevel,
    role: dbRole,
    createdAt: row?.created_at || user.created_at || new Date().toISOString(),
  };
}

async function fetchProfileRowDetailed(
  client: SupabaseClient,
  userId: string,
): Promise<{ row: ProfileRow | null; errorCode: string | null; errorMessage: string | null }> {
  const tryClient = async (
    target: SupabaseClient,
  ): Promise<{ row: ProfileRow | null; errorCode: string | null; errorMessage: string | null }> => {
    const fullRes = await target
      .from('profiles')
      .select('id, email, full_name, institution, role, academic_level, created_at')
      .eq('id', userId)
      .maybeSingle();

    if (!fullRes.error) {
      return {
        row: (fullRes.data as ProfileRow | null) ?? null,
        errorCode: null,
        errorMessage: null,
      };
    }

    if (isMissingColumnError(fullRes.error, 'email')) {
      const legacyRes = await target
        .from('profiles')
        .select('id, full_name, institution, role, academic_level, created_at')
        .eq('id', userId)
        .maybeSingle();
      if (!legacyRes.error) {
        return {
          row: (legacyRes.data as ProfileRow | null) ?? null,
          errorCode: null,
          errorMessage: null,
        };
      }
    }

    if (fullRes.error.code === '42703' || fullRes.error.code === 'PGRST204') {
      const minimalRes = await target
        .from('profiles')
        .select('id, role')
        .eq('id', userId)
        .maybeSingle();
      if (!minimalRes.error) {
        return {
          row: (minimalRes.data as ProfileRow | null) ?? null,
          errorCode: null,
          errorMessage: null,
        };
      }
    }

    return {
      row: null,
      errorCode: fullRes.error.code || null,
      errorMessage: fullRes.error.message || null,
    };
  };

  const primary = await tryClient(client);
  if (primary.row) {
    return primary;
  }

  // Fallback to server-only service-role client strictly scoped to the verified auth userId
  const serviceClient = createSupabaseServiceClient();
  if (serviceClient) {
    const fallback = await tryClient(serviceClient);
    if (fallback.row) {
      return fallback;
    }
    if (fallback.errorCode || fallback.errorMessage) {
      return fallback;
    }
  }

  if (primary.errorMessage && !isMissingTableError({ code: primary.errorCode ?? undefined, message: primary.errorMessage })) {
    console.error('Supabase fetchProfileRow error:', primary.errorCode || null, primary.errorMessage);
  }
  return primary;
}

async function fetchProfileRow(client: SupabaseClient, userId: string): Promise<ProfileRow | null> {
  const { row } = await fetchProfileRowDetailed(client, userId);
  return row;
}

async function ensureProfileRow(
  user: User,
  dbClient: SupabaseClient,
  override?: { fullName?: string; institution?: string; academicLevel?: AcademicLevel },
): Promise<ProfileRow | null> {
  const existing = await fetchProfileRow(dbClient, user.id);
  const email = (user.email || '').trim().toLowerCase();

  if (existing) {
    // Best-effort email backfill if column exists and is empty
    if (email && !existing.email) {
      const updater = createSupabaseServiceClient() ?? dbClient;
      await updater.from('profiles').update({ email }).eq('id', user.id).then(
        () => undefined,
        () => undefined,
      );
      existing.email = email;
    }
    return existing;
  }

  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    sanitizeText(override?.fullName, 100) ||
    sanitizeText(meta.full_name, 100) ||
    email.split('@')[0] ||
    'Student';
  const institution =
    sanitizeText(override?.institution, 120) || sanitizeText(meta.institution, 120) || '';
  const academicLevel = override?.academicLevel ?? normalizeAcademicLevel(meta.academic_level);
  const role: UserRole = resolveRole(email);

  const writer = createSupabaseServiceClient() ?? dbClient;
  const payloadWithEmail = {
    id: user.id,
    email,
    full_name: fullName,
    institution,
    academic_level: academicLevel,
    role,
  };

  let insRes = await writer
    .from('profiles')
    .upsert(payloadWithEmail, { onConflict: 'id' })
    .select('id, email, full_name, institution, role, academic_level, created_at')
    .maybeSingle();

  if (insRes.error && isMissingColumnError(insRes.error, 'email')) {
    insRes = await writer
      .from('profiles')
      .upsert(
        {
          id: user.id,
          full_name: fullName,
          institution,
          academic_level: academicLevel,
          role,
        },
        { onConflict: 'id' },
      )
      .select('id, full_name, institution, role, academic_level, created_at')
      .maybeSingle();
  }

  if (insRes.error) {
    if (!isMissingTableError(insRes.error)) {
      console.error('Supabase ensureProfileRow error:', insRes.error.message);
    }
    return null;
  }
  return (insRes.data as ProfileRow | null) ?? null;
}

async function getAuthenticatedContext(req: Request, res?: Response): Promise<AuthContext | null> {
  if (!isSupabaseAuthConfigured()) {
    return null;
  }

  const bearerToken = readBearerToken(req);
  const { accessToken: cookieAccess, refreshToken: cookieRefresh } = readAuthCookies(req);

  let usedCookie = false;
  let accessToken = bearerToken;
  if (!accessToken) {
    usedCookie = true;
    accessToken = cookieAccess;
    if (!accessToken && !cookieRefresh) {
      return null;
    }
    if (!verifyCookieCsrf(req)) {
      return null;
    }
  }

  const anonClient = createSupabaseClient();
  let user: User | null = null;

  if (accessToken) {
    const { data, error } = await anonClient.auth.getUser(accessToken);
    if (!error && data.user) {
      user = data.user;
    }
  }

  // Transparent server-side refresh using HttpOnly refresh cookie if access token expired
  if (!user && usedCookie && cookieRefresh) {
    const { data, error } = await anonClient.auth.refreshSession({ refresh_token: cookieRefresh });
    if (!error && data.session && data.user) {
      accessToken = data.session.access_token;
      user = data.user;
      if (res && !res.headersSent) {
        setAuthCookies(req, res, data.session);
      }
    } else if (res && !res.headersSent && error && error.status && error.status >= 400 && error.status < 500) {
      clearAuthCookies(req, res);
    }
  }

  if (!user || !accessToken) {
    return null;
  }

  const dbClient = createSupabaseClient(accessToken);
  const profileRow = await fetchProfileRow(dbClient, user.id);
  const email = (user.email || '').trim().toLowerCase();

  // Trusted database role check: requires BOTH verified auth.users email AND public.profiles.role = 'admin'
  const dbRole: UserRole =
    profileRow?.role === 'admin' && resolveRole(email) === 'admin' ? 'admin' : 'student';
  const profile = toStudentProfileFromSources(user, profileRow);
  profile.role = dbRole;

  return {
    user,
    userId: user.id,
    email,
    accessToken,
    dbClient,
    dbRole,
    profile,
  };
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

async function requireStudent(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  if (!isSupabaseAuthConfigured()) {
    res.status(503).json({
      error:
        'Supabase authentication is not configured on the server. Set SUPABASE_URL and SUPABASE_ANON_KEY (or SUPABASE_PUBLISHABLE_KEY).',
      code: 'SUPABASE_NOT_CONFIGURED',
    });
    return;
  }
  const ctx = await getAuthenticatedContext(req, res);
  if (!ctx) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  req.auth = ctx;
  next();
}

async function requireAdmin(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  if (!isSupabaseAuthConfigured()) {
    res.status(503).json({
      error: 'Supabase authentication is not configured on the server.',
      code: 'SUPABASE_NOT_CONFIGURED',
    });
    return;
  }
  const ctx = await getAuthenticatedContext(req, res);
  if (!ctx) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (!isAuthorizedAdminContext(ctx)) {
    res.status(403).json({ error: 'Administrator authorization required.' });
    return;
  }
  req.auth = ctx;
  next();
}

function mapCertificateRow(row: CertificateRow): IssuedCertificate {
  return {
    reference: row.reference,
    studentId: row.student_id || '',
    studentName: row.student_name,
    deviceId: row.device_id || '',
    courseTitle: row.course_title_json,
    scoreOutOf20: row.score_out_of_20 !== null && row.score_out_of_20 !== undefined ? Number(row.score_out_of_20) : null,
    issuedAt: row.issued_at,
    verifiedBy: row.verified_by,
  };
}

function mapQuizAttemptRow(row: StudentAnswerRow): QuizAttemptResult {
  const corrections = Array.isArray(row.corrections_json) ? row.corrections_json : [];
  const totalQuestions = corrections.length;
  const correctCount = corrections.filter((c) => c.isCorrect).length;
  const incorrectCount = Math.max(0, totalQuestions - correctCount);
  const scoreOutOf20 = Number(row.score_out_of_20);
  return {
    id: row.id,
    deviceId: row.device_id,
    submittedAt: row.submitted_at,
    durationSeconds: Number(row.duration_seconds ?? 0),
    totalQuestions,
    correctCount,
    incorrectCount,
    scoreOutOf20,
    percentage: Number(row.percentage),
    passed: Boolean(row.passed),
    difficultyFilter: 'all',
    previousAttemptScore: null,
    previousBestScore: null,
    improvementDelta: null,
    saved: true,
    corrections,
  };
}

function mapExamAttemptRow(row: ExamAttemptRow): ExamAttemptResult {
  const corrections = Array.isArray(row.corrections_json) ? row.corrections_json : [];
  const totalQuestions = corrections.length;
  const correctCount = corrections.filter((c) => c.isCorrect).length;
  const pointsEarned = Number(row.points_earned);
  const maxPoints = Number(row.max_points);
  const percentage = maxPoints > 0 ? Math.round((pointsEarned / maxPoints) * 100) : 0;
  return {
    id: row.id,
    level: normalizeAcademicLevel(row.level),
    submittedAt: row.submitted_at,
    durationSeconds: Number(row.duration_seconds ?? 0),
    totalQuestions,
    correctCount,
    pointsEarned,
    maxPoints,
    scoreOutOf20: Number(row.score_out_of_20),
    percentage,
    passed: Boolean(row.passed),
    saved: true,
    corrections,
  };
}

function mapFaultAttemptRow(row: FaultSimulationRow): FaultAttemptResult {
  const scenario = getAllFaultScenarios().find((s) => s.id === row.scenario_id);
  const pointsEarned = Number(row.points_earned ?? 0);
  return {
    id: row.id,
    scenarioId: row.scenario_id,
    category: (VALID_FAULT_CATEGORIES.has(row.category as FaultCategory)
      ? row.category
      : scenario?.category || 'ecg-signal') as FaultCategory,
    difficulty: scenario?.difficulty || 'medium',
    selectedIndex: row.is_correct ? (scenario?.correctIndex ?? 0) : -1,
    correctIndex: scenario?.correctIndex ?? 0,
    isCorrect: Boolean(row.is_correct),
    pointsEarned,
    maxPoints: scenario?.points ?? Math.max(pointsEarned, 25),
    explanation: scenario?.explanation ?? { fr: '', ar: '', en: '' },
    submittedAt: row.submitted_at,
    saved: true,
  };
}

async function loadProgressRow(client: SupabaseClient, userId: string): Promise<ProgressRow | null> {
  const res = await client
    .from('student_progress')
    .select(
      'student_id, favorites, recently_viewed, completed_lessons, flashcard_mastered, simulator_completed, explored_3d_devices, library_favorites',
    )
    .eq('student_id', userId)
    .maybeSingle();

  if (res.error) {
    if (!isMissingTableError(res.error)) {
      console.error('Supabase loadProgressRow error:', res.error.message);
    }
    return null;
  }
  return (res.data as ProgressRow | null) ?? null;
}

async function saveProgressRow(
  ctx: AuthContext,
  fields: Partial<Omit<ProgressRow, 'student_id'>>,
): Promise<boolean> {
  const existing = await loadProgressRow(ctx.dbClient, ctx.userId);
  const merged = {
    student_id: ctx.userId,
    favorites: fields.favorites ?? existing?.favorites ?? [],
    recently_viewed: fields.recently_viewed ?? existing?.recently_viewed ?? [],
    completed_lessons: fields.completed_lessons ?? existing?.completed_lessons ?? [],
    flashcard_mastered: fields.flashcard_mastered ?? existing?.flashcard_mastered ?? [],
    simulator_completed: fields.simulator_completed ?? existing?.simulator_completed ?? [],
    explored_3d_devices: fields.explored_3d_devices ?? existing?.explored_3d_devices ?? [],
    library_favorites: fields.library_favorites ?? existing?.library_favorites ?? [],
    updated_at: new Date().toISOString(),
  };

  const res = await ctx.dbClient
    .from('student_progress')
    .upsert(merged, { onConflict: 'student_id' });

  if (res.error) {
    if (!isMissingTableError(res.error)) {
      console.error('Supabase saveProgressRow error:', res.error.message);
    }
    return false;
  }
  return true;
}

async function loadStudentProgress(ctx: AuthContext): Promise<StudentProgressState> {
  const [progRow, answersRes, examsRes, faultsRes, challengesRes, certsRes] = await Promise.all([
    loadProgressRow(ctx.dbClient, ctx.userId),
    ctx.dbClient
      .from('student_answers')
      .select('id, student_id, device_id, score_out_of_20, percentage, passed, duration_seconds, corrections_json, submitted_at')
      .eq('student_id', ctx.userId)
      .order('submitted_at', { ascending: false })
      .limit(60),
    ctx.dbClient
      .from('examination_attempts')
      .select('id, student_id, level, score_out_of_20, points_earned, max_points, passed, duration_seconds, corrections_json, submitted_at')
      .eq('student_id', ctx.userId)
      .order('submitted_at', { ascending: false })
      .limit(40),
    ctx.dbClient
      .from('device_simulations')
      .select('id, student_id, scenario_id, category, is_correct, points_earned, submitted_at')
      .eq('student_id', ctx.userId)
      .order('submitted_at', { ascending: false })
      .limit(60),
    ctx.dbClient
      .from('challenge_submissions')
      .select('student_id, challenge_id, points_earned, max_points, completed_at')
      .eq('student_id', ctx.userId),
    ctx.dbClient
      .from('certificates')
      .select('reference, student_id, student_name, device_id, course_title_json, score_out_of_20, verified_by, issued_at')
      .eq('student_id', ctx.userId)
      .order('issued_at', { ascending: false }),
  ]);

  const attempts =
    !answersRes.error && Array.isArray(answersRes.data)
      ? (answersRes.data as StudentAnswerRow[]).map(mapQuizAttemptRow)
      : [];
  const examAttempts =
    !examsRes.error && Array.isArray(examsRes.data)
      ? (examsRes.data as ExamAttemptRow[]).map(mapExamAttemptRow)
      : [];
  const faultAttempts =
    !faultsRes.error && Array.isArray(faultsRes.data)
      ? (faultsRes.data as FaultSimulationRow[]).map(mapFaultAttemptRow)
      : [];
  const challengeResults: ChallengeResultEntry[] =
    !challengesRes.error && Array.isArray(challengesRes.data)
      ? (challengesRes.data as ChallengeSubmissionRow[]).map((r) => ({
          challengeId: r.challenge_id as ChallengeId,
          pointsEarned: Number(r.points_earned),
          maxPoints: Number(r.max_points),
          completedAt: r.completed_at,
        }))
      : [];

  const dbCertificates =
    !certsRes.error && Array.isArray(certsRes.data)
      ? (certsRes.data as CertificateRow[]).map(mapCertificateRow)
      : [];
  const fallbackCertificates = (store.certificates ?? []).filter(
    (c) => c.studentId === ctx.userId && !dbCertificates.some((dc) => dc.reference === c.reference),
  );

  const progress = normalizeProgress({
    favorites: progRow?.favorites ?? [],
    recentlyViewed: progRow?.recently_viewed ?? [],
    completedLessons: progRow?.completed_lessons ?? [],
    flashcardMastered: progRow?.flashcard_mastered ?? [],
    simulatorCompleted: progRow?.simulator_completed ?? [],
    explored3DDevices: progRow?.explored_3d_devices ?? [],
    libraryFavorites: progRow?.library_favorites ?? [],
    attempts,
    examAttempts,
    faultAttempts,
    challengeResults,
    issuedCertificates: [...dbCertificates, ...fallbackCertificates],
    achievements: [],
  });
  progress.achievements = computeAchievements(progress);
  return progress;
}

function getAdminDbClient(ctx: AuthContext): SupabaseClient {
  return createSupabaseServiceClient() ?? ctx.dbClient;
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

async function computeLeaderboard(currentCtx: AuthContext | null): Promise<LeaderboardEntry[]> {
  if (!isSupabaseAuthConfigured()) return [];

  const serviceClient = createSupabaseServiceClient();
  const client = serviceClient ?? currentCtx?.dbClient ?? null;
  if (!client) return [];

  try {
    // Without service role key, RLS only returns the signed-in student's own entry safely
    const [profilesRes, progRes, challengesRes, faultsRes, examsRes] = await Promise.all([
      client.from('profiles').select('id, full_name, institution'),
      client.from('student_progress').select('student_id, completed_lessons, explored_3d_devices'),
      client.from('challenge_submissions').select('student_id, points_earned'),
      client.from('device_simulations').select('student_id, is_correct, points_earned'),
      client.from('examination_attempts').select('student_id, score_out_of_20'),
    ]);

    if (profilesRes.error || !Array.isArray(profilesRes.data)) return [];

    const progMap = new Map<string, { lessons: number; lab3d: number }>();
    for (const r of (progRes.data as Array<{ student_id: string; completed_lessons?: string[]; explored_3d_devices?: string[] }> | null) ?? []) {
      progMap.set(r.student_id, {
        lessons: Array.isArray(r.completed_lessons) ? r.completed_lessons.length : 0,
        lab3d: Array.isArray(r.explored_3d_devices) ? r.explored_3d_devices.length : 0,
      });
    }

    const challengePtsMap = new Map<string, { pts: number; count: number }>();
    for (const r of (challengesRes.data as Array<{ student_id: string; points_earned: number }> | null) ?? []) {
      const cur = challengePtsMap.get(r.student_id) ?? { pts: 0, count: 0 };
      cur.pts += Number(r.points_earned ?? 0);
      cur.count += 1;
      challengePtsMap.set(r.student_id, cur);
    }

    const faultPtsMap = new Map<string, number>();
    for (const r of (faultsRes.data as Array<{ student_id: string; is_correct: boolean; points_earned: number }> | null) ?? []) {
      if (!r.is_correct) continue;
      faultPtsMap.set(r.student_id, (faultPtsMap.get(r.student_id) ?? 0) + Number(r.points_earned ?? 0));
    }

    const examPtsMap = new Map<string, number>();
    for (const r of (examsRes.data as Array<{ student_id: string; score_out_of_20: number }> | null) ?? []) {
      examPtsMap.set(
        r.student_id,
        (examPtsMap.get(r.student_id) ?? 0) + Math.round(Number(r.score_out_of_20 ?? 0) * 5),
      );
    }

    const entries = (profilesRes.data as Array<{ id: string; full_name: string; institution?: string }>).map(
      (p) => {
        const pr = progMap.get(p.id) ?? { lessons: 0, lab3d: 0 };
        const ch = challengePtsMap.get(p.id) ?? { pts: 0, count: 0 };
        const faultPts = faultPtsMap.get(p.id) ?? 0;
        const examPts = examPtsMap.get(p.id) ?? 0;
        const totalPoints = ch.pts + faultPts + pr.lessons * 25 + examPts + pr.lab3d * 15;
        return {
          displayName: anonymizeDisplayName(p.full_name || 'Student'),
          institution: p.institution || '',
          totalPoints,
          challengesCompleted: ch.count,
          badgesCount:
            (pr.lessons >= 1 ? 1 : 0) +
            (pr.lessons >= 7 ? 1 : 0) +
            (pr.lab3d >= 4 ? 1 : 0) +
            (ch.count >= 3 ? 1 : 0),
          isCurrentStudent: currentCtx ? p.id === currentCtx.userId : false,
        };
      },
    );

    entries.sort((a, b) => b.totalPoints - a.totalPoints);
    return entries.slice(0, 15).map((e, idx) => ({
      rank: idx + 1,
      ...e,
    }));
  } catch {
    return [];
  }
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

function asyncHandler(
  fn: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>,
): (req: Request, res: Response, next: NextFunction) => void {
  return (req, res, next) => {
    fn(req as AuthRequest, res, next).catch(next);
  };
}

export function createApiApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (
      req.path.startsWith('/api/auth') ||
      req.path.startsWith('/api/student') ||
      req.path.startsWith('/api/admin')
    ) {
      res.setHeader('Cache-Control', 'no-store');
    }
    next();
  });

  // ---- Public Platform Content ----
  app.get(
    '/api/content/public',
    asyncHandler(async (req, res) => {
      const current = await getAuthenticatedContext(req, res);
      const leaderboard = await computeLeaderboard(current);
      res.json({
        announcements: store.announcements ?? [],
        customCourses: store.customCourses ?? [],
        customDocuments: store.customDocuments ?? [],
        researchAssignments: store.researchAssignments ?? [],
        leaderboard,
      });
    }),
  );

  // ---- Supabase Authentication Configuration Status ----
  app.get('/api/auth/config-status', (_req, res) => {
    res.json({
      configured: isSupabaseAuthConfigured(),
      provider: 'supabase',
    });
  });

  // ---- Unified Supabase Authentication Routes ----
  app.post(
    '/api/auth/register',
    asyncHandler(async (req, res) => {
      // Strictly reject any client attempt to self-assign a privileged role
      if (req.body?.role !== undefined && req.body.role !== 'student') {
        res.status(403).json({ error: 'Role assignment is not allowed during registration.' });
        return;
      }

      if (!isSupabaseAuthConfigured()) {
        res.status(503).json({
          code: 'SUPABASE_NOT_CONFIGURED',
          error:
            'Supabase Authentication is not configured on the server. Set SUPABASE_URL and SUPABASE_ANON_KEY (or SUPABASE_PUBLISHABLE_KEY).',
        });
        return;
      }

      const fullName = sanitizeText(req.body?.fullName, 100);
      const email = sanitizeText(req.body?.email, 160).toLowerCase();
      const institution = sanitizeText(req.body?.institution, 120);
      const academicLevel = normalizeAcademicLevel(req.body?.academicLevel);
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

      const supabase = createSupabaseClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // NEVER include role in user_metadata; Postgres trigger & server enforce it
          data: {
            full_name: fullName,
            institution,
            academic_level: academicLevel,
          },
        },
      });

      if (error) {
        const mapped = mapSupabaseAuthError(error, 'register');
        res.status(mapped.status).json({ error: mapped.error, code: mapped.code });
        return;
      }

      if (!data.user) {
        res.status(502).json({
          code: 'SIGNUP_NO_USER',
          error: 'Supabase did not return a user record for this registration.',
        });
        return;
      }

      // Supabase returns empty identities when email confirmation is enabled and email already exists
      if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        res.status(409).json({
          code: 'EMAIL_ALREADY_EXISTS',
          error: 'An account with this email already exists. Please sign in instead.',
        });
        return;
      }

      // Email confirmation required: do NOT fake a logged-in session or set auth cookies
      if (!data.session) {
        const serviceClient = createSupabaseServiceClient();
        if (serviceClient) {
          await ensureProfileRow(data.user, serviceClient, {
            fullName,
            institution,
            academicLevel,
          });
        }
        res.status(201).json({
          ok: true,
          requiresEmailConfirmation: true,
          email,
          message:
            'Account created! Please check your email inbox to confirm your account before signing in.',
        });
        return;
      }

      // Session issued immediately (email confirmation disabled in Supabase)
      setAuthCookies(req, res, data.session);
      const userClient = createSupabaseClient(data.session.access_token);
      const profileRow = await ensureProfileRow(data.user, userClient, {
        fullName,
        institution,
        academicLevel,
      });

      const resolvedEmail = (data.user.email || email).trim().toLowerCase();
      const dbRole: UserRole =
        profileRow?.role === 'admin' && resolveRole(resolvedEmail) === 'admin' ? 'admin' : 'student';
      const profile = toStudentProfileFromSources(data.user, profileRow);
      profile.role = dbRole;

      const ctx: AuthContext = {
        user: data.user,
        userId: data.user.id,
        email: resolvedEmail,
        accessToken: data.session.access_token,
        dbClient: userClient,
        dbRole,
        profile,
      };
      const progress = await loadStudentProgress(ctx);

      res.status(201).json({
        token: data.session.access_token,
        requiresEmailConfirmation: false,
        isAdmin: isAuthorizedAdminContext(ctx),
        student: profile,
        progress,
      });
    }),
  );

  app.post(
    '/api/auth/login',
    asyncHandler(async (req, res) => {
      if (!isSupabaseAuthConfigured()) {
        res.status(503).json({
          code: 'SUPABASE_NOT_CONFIGURED',
          error:
            'Supabase Authentication is not configured on the server. Set SUPABASE_URL and SUPABASE_ANON_KEY (or SUPABASE_PUBLISHABLE_KEY).',
        });
        return;
      }

      const email = sanitizeText(req.body?.email, 160).toLowerCase();
      const password = typeof req.body?.password === 'string' ? req.body.password : '';

      if (!isValidEmail(email) || password.length === 0) {
        res.status(400).json({ error: 'Email and password are required.' });
        return;
      }

      const supabase = createSupabaseClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.warn('Supabase login rejected:', {
          code: error.code || null,
          status: error.status || null,
          message: error.message || null,
        });
        const mapped = mapSupabaseAuthError(error, 'login');
        res.status(mapped.status).json({ error: mapped.error, code: mapped.code });
        return;
      }

      if (!data.user || !data.session) {
        console.warn('Supabase login returned no session object.');
        res.status(401).json({
          code: 'NO_SESSION_RETURNED',
          error: 'Unable to establish an authenticated Supabase session.',
        });
        return;
      }

      setAuthCookies(req, res, data.session);
      const userClient = createSupabaseClient(data.session.access_token);
      const profileRow = await ensureProfileRow(data.user, userClient);
      const resolvedEmail = (data.user.email || email).trim().toLowerCase();
      const dbRole: UserRole =
        profileRow?.role === 'admin' && resolveRole(resolvedEmail) === 'admin' ? 'admin' : 'student';
      const profile = toStudentProfileFromSources(data.user, profileRow);
      profile.role = dbRole;

      const ctx: AuthContext = {
        user: data.user,
        userId: data.user.id,
        email: resolvedEmail,
        accessToken: data.session.access_token,
        dbClient: userClient,
        dbRole,
        profile,
      };
      const progress = await loadStudentProgress(ctx);

      res.json({
        token: data.session.access_token,
        isAdmin: isAuthorizedAdminContext(ctx),
        student: profile,
        progress,
      });
    }),
  );

  app.post(
    '/api/auth/logout',
    asyncHandler(async (req, res) => {
      if (isSupabaseAuthConfigured()) {
        const bearer = readBearerToken(req);
        const { accessToken: cookieAccess } = readAuthCookies(req);
        const activeToken = bearer || (verifyCookieCsrf(req) ? cookieAccess : null);
        if (activeToken) {
          await createSupabaseClient(activeToken)
            .auth.signOut()
            .catch(() => undefined);
        }
      }
      clearAuthCookies(req, res);
      res.json({ ok: true });
    }),
  );

  const resolveSafeRedirectUrl = (req: Request): string => {
    const appUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
    if (appUrl && /^https?:\/\//i.test(appUrl) && !appUrl.includes('MY_APP_URL')) {
      return appUrl;
    }
    const rawHost =
      (typeof req.headers['x-forwarded-host'] === 'string'
        ? req.headers['x-forwarded-host'].split(',')[0].trim()
        : req.headers.host) || '';
    const proto = isSecureRequest(req) ? 'https' : 'http';
    const originHeader = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    if (originHeader && rawHost) {
      try {
        const parsed = new URL(originHeader);
        if (
          (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
          parsed.host.toLowerCase() === rawHost.toLowerCase()
        ) {
          return parsed.origin;
        }
      } catch {
        // Fall through to host header
      }
    }
    if (rawHost && /^[a-z0-9.:-]+$/i.test(rawHost)) {
      return `${proto}://${rawHost}`;
    }
    return '';
  };

  app.post(
    '/api/auth/forgot-password',
    asyncHandler(async (req, res) => {
      if (!isSupabaseAuthConfigured()) {
        res.status(503).json({
          code: 'SUPABASE_NOT_CONFIGURED',
          error:
            'Supabase Authentication is not configured on the server. Set SUPABASE_URL and SUPABASE_ANON_KEY (or SUPABASE_PUBLISHABLE_KEY).',
        });
        return;
      }

      const email = sanitizeText(req.body?.email, 160).toLowerCase();
      if (!isValidEmail(email)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }

      const supabase = createSupabaseClient();
      const redirectTo = resolveSafeRedirectUrl(req);
      const { error } = await supabase.auth.resetPasswordForEmail(
        email,
        redirectTo ? { redirectTo } : undefined,
      );

      if (error) {
        const code = (error.code || '').toLowerCase();
        const msg = (error.message || '').toLowerCase();
        if (
          code === 'over_email_send_rate_limit' ||
          code === 'over_request_rate_limit' ||
          msg.includes('rate limit') ||
          error.status === 429
        ) {
          res.status(429).json({
            code: 'RATE_LIMITED',
            error: 'Too many requests. Please wait a few minutes and try again.',
          });
          return;
        }
        // Do not reveal whether the email exists for non-rate-limit errors
        console.warn('Supabase resetPasswordForEmail notice:', error.message);
      }

      res.json({
        ok: true,
        message: 'If an account exists for this email, a password reset link has been sent.',
      });
    }),
  );

  app.post(
    '/api/auth/reset-password',
    asyncHandler(async (req, res) => {
      if (!isSupabaseAuthConfigured()) {
        res.status(503).json({
          code: 'SUPABASE_NOT_CONFIGURED',
          error: 'Supabase Authentication is not configured on the server.',
        });
        return;
      }

      const recoveryToken =
        typeof req.body?.accessToken === 'string' ? req.body.accessToken.trim() : '';
      const newPassword =
        typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

      if (!recoveryToken || recoveryToken.length < 20) {
        res.status(400).json({
          code: 'INVALID_RECOVERY_TOKEN',
          error: 'Recovery link is invalid or expired. Please request a new password reset email.',
        });
        return;
      }

      if (newPassword.length < 8 || newPassword.length > 128) {
        res.status(400).json({
          code: 'WEAK_PASSWORD',
          error: 'Password must contain at least 8 characters.',
        });
        return;
      }

      const supabase = createSupabaseClient();
      const { data: userData, error: userErr } = await supabase.auth.getUser(recoveryToken);
      if (userErr || !userData.user) {
        res.status(401).json({
          code: 'INVALID_RECOVERY_TOKEN',
          error: 'Recovery link is invalid or expired. Please request a new password reset email.',
        });
        return;
      }

      const { url, publicKey } = getSupabaseConfig();
      const updateRes = await fetch(`${url}/auth/v1/user`, {
        method: 'PUT',
        headers: {
          apikey: publicKey,
          Authorization: `Bearer ${recoveryToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password: newPassword }),
      });

      if (!updateRes.ok) {
        const errPayload = (await updateRes.json().catch(() => ({}))) as {
          msg?: string;
          message?: string;
          error_code?: string;
        };
        res.status(updateRes.status >= 400 && updateRes.status < 500 ? updateRes.status : 502).json({
          code: (errPayload.error_code || 'RESET_FAILED').toUpperCase(),
          error:
            sanitizeText(errPayload.msg || errPayload.message, 220) ||
            'Unable to update password. Please request a new recovery link.',
        });
        return;
      }

      clearAuthCookies(req, res);
      res.json({
        ok: true,
        message: 'Password updated successfully. You can now sign in with your new password.',
      });
    }),
  );

  app.post(
    '/api/auth/resend-confirmation',
    asyncHandler(async (req, res) => {
      if (!isSupabaseAuthConfigured()) {
        res.status(503).json({
          code: 'SUPABASE_NOT_CONFIGURED',
          error: 'Supabase Authentication is not configured on the server.',
        });
        return;
      }

      const email = sanitizeText(req.body?.email, 160).toLowerCase();
      if (!isValidEmail(email)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }

      const supabase = createSupabaseClient();
      const emailRedirectTo = resolveSafeRedirectUrl(req);
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        ...(emailRedirectTo ? { options: { emailRedirectTo } } : {}),
      });

      if (error) {
        const code = (error.code || '').toLowerCase();
        const msg = (error.message || '').toLowerCase();
        if (
          code === 'over_email_send_rate_limit' ||
          code === 'over_request_rate_limit' ||
          msg.includes('rate limit') ||
          error.status === 429
        ) {
          res.status(429).json({
            code: 'RATE_LIMITED',
            error: 'Too many requests. Please wait a few minutes and try again.',
          });
          return;
        }
        console.warn('Supabase resend confirmation notice:', error.message);
      }

      res.json({
        ok: true,
        message: 'If this account is awaiting confirmation, a new verification email has been sent.',
      });
    }),
  );

  app.get(
    '/api/auth/me',
    requireStudent,
    asyncHandler(async (req, res) => {
      const ctx = req.auth!;
      const progress = await loadStudentProgress(ctx);
      res.json({
        isAdmin: isAuthorizedAdminContext(ctx),
        student: ctx.profile,
        progress,
      });
    }),
  );

  // ---- Student Private Profile & Progress Routes ----
  app.patch(
    '/api/student/profile',
    requireStudent,
    asyncHandler(async (req, res) => {
      if (
        req.body?.role !== undefined ||
        req.body?.email !== undefined ||
        req.body?.id !== undefined
      ) {
        res.status(403).json({ error: 'Protected account attributes cannot be modified.' });
        return;
      }

      const ctx = req.auth!;
      const updates: Record<string, string> = {};
      if (req.body?.academicLevel !== undefined) {
        const levelRaw = sanitizeText(req.body.academicLevel, 4).toUpperCase();
        if (!VALID_LEVELS.has(levelRaw as AcademicLevel)) {
          res.status(400).json({ error: 'Invalid academic level.' });
          return;
        }
        updates.academic_level = levelRaw;
      }
      if (req.body?.institution !== undefined) {
        updates.institution = sanitizeText(req.body.institution, 120);
      }

      if (Object.keys(updates).length === 0) {
        res.json({ student: ctx.profile });
        return;
      }

      const { error } = await ctx.dbClient.from('profiles').update(updates).eq('id', ctx.userId);
      if (error) {
        res.status(502).json({ error: 'Unable to update profile in Supabase.' });
        return;
      }

      // Best-effort sync to auth.users user_metadata so fallback reads stay consistent
      const metaUpdates: Record<string, unknown> = {
        ...((ctx.user.user_metadata ?? {}) as Record<string, unknown>),
      };
      if (updates.academic_level !== undefined) metaUpdates.academic_level = updates.academic_level;
      if (updates.institution !== undefined) metaUpdates.institution = updates.institution;
      const serviceClient = createSupabaseServiceClient();
      if (serviceClient) {
        await serviceClient.auth.admin
          .updateUserById(ctx.userId, { user_metadata: metaUpdates })
          .catch(() => undefined);
      } else {
        await ctx.dbClient.auth.updateUser({ data: metaUpdates }).catch(() => undefined);
      }

      const refreshedRow = await fetchProfileRow(ctx.dbClient, ctx.userId);
      const profile = toStudentProfileFromSources(ctx.user, refreshedRow);
      profile.role = ctx.dbRole;
      res.json({ student: profile });
    }),
  );

  app.get(
    '/api/student/progress',
    requireStudent,
    asyncHandler(async (req, res) => {
      const progress = await loadStudentProgress(req.auth!);
      res.json({ progress });
    }),
  );

  app.post(
    '/api/student/favorite',
    requireStudent,
    asyncHandler(async (req, res) => {
      const deviceId = sanitizeText(req.body?.deviceId, 40);
      if (!VALID_DEVICE_IDS.has(deviceId)) {
        res.status(400).json({ error: 'Invalid device ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      const favorites = [...(row?.favorites ?? [])];
      const idx = favorites.indexOf(deviceId);
      if (idx >= 0) favorites.splice(idx, 1);
      else favorites.push(deviceId);
      await saveProgressRow(ctx, { favorites });
      res.json({ favorites });
    }),
  );

  app.post(
    '/api/student/recent',
    requireStudent,
    asyncHandler(async (req, res) => {
      const deviceId = sanitizeText(req.body?.deviceId, 40);
      if (!VALID_DEVICE_IDS.has(deviceId)) {
        res.status(400).json({ error: 'Invalid device ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      const recentlyViewed = [
        deviceId,
        ...(row?.recently_viewed ?? []).filter((id) => id !== deviceId),
      ].slice(0, 6);
      await saveProgressRow(ctx, { recently_viewed: recentlyViewed });
      res.json({ recentlyViewed });
    }),
  );

  app.post(
    '/api/student/complete',
    requireStudent,
    asyncHandler(async (req, res) => {
      const deviceId = sanitizeText(req.body?.deviceId, 40);
      const completed = Boolean(req.body?.completed ?? true);
      if (!VALID_DEVICE_IDS.has(deviceId)) {
        res.status(400).json({ error: 'Invalid device ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      let completedLessons = [...(row?.completed_lessons ?? [])];
      if (completed) {
        if (!completedLessons.includes(deviceId)) completedLessons.push(deviceId);
      } else {
        completedLessons = completedLessons.filter((id) => id !== deviceId);
      }
      await saveProgressRow(ctx, { completed_lessons: completedLessons });
      const progress = await loadStudentProgress(ctx);
      progress.completedLessons = completedLessons;
      res.json({
        completedLessons,
        achievements: computeAchievements(progress),
      });
    }),
  );

  app.post(
    '/api/student/flashcard',
    requireStudent,
    asyncHandler(async (req, res) => {
      const cardId = sanitizeText(req.body?.cardId, 60);
      if (!cardId || !/^[a-z0-9-]+$/i.test(cardId)) {
        res.status(400).json({ error: 'Invalid flashcard ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      const flashcardMastered = [...(row?.flashcard_mastered ?? [])];
      const idx = flashcardMastered.indexOf(cardId);
      if (idx >= 0) flashcardMastered.splice(idx, 1);
      else flashcardMastered.push(cardId);
      await saveProgressRow(ctx, { flashcard_mastered: flashcardMastered });
      res.json({ flashcardMastered });
    }),
  );

  app.post(
    '/api/student/simulator',
    requireStudent,
    asyncHandler(async (req, res) => {
      const simulatorId = sanitizeText(req.body?.simulatorId, 40) as SimulatorId;
      const completed = Boolean(req.body?.completed ?? true);
      if (!VALID_SIMULATOR_IDS.has(simulatorId)) {
        res.status(400).json({ error: 'Invalid simulator ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      let simulatorCompleted = [...(row?.simulator_completed ?? [])];
      if (completed) {
        if (!simulatorCompleted.includes(simulatorId)) simulatorCompleted.push(simulatorId);
      } else {
        simulatorCompleted = simulatorCompleted.filter((id) => id !== simulatorId);
      }
      await saveProgressRow(ctx, { simulator_completed: simulatorCompleted });
      const progress = await loadStudentProgress(ctx);
      progress.simulatorCompleted = simulatorCompleted;
      res.json({
        simulatorCompleted,
        achievements: computeAchievements(progress),
      });
    }),
  );

  app.post(
    '/api/student/lab3d',
    requireStudent,
    asyncHandler(async (req, res) => {
      const deviceId = sanitizeText(req.body?.deviceId, 40) as Lab3DDeviceId;
      if (!VALID_LAB3D_IDS.has(deviceId)) {
        res.status(400).json({ error: 'Invalid 3D device ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      const set = new Set<Lab3DDeviceId>(row?.explored_3d_devices ?? []);
      set.add(deviceId);
      const explored3DDevices = Array.from(set);
      await saveProgressRow(ctx, { explored_3d_devices: explored3DDevices });
      const progress = await loadStudentProgress(ctx);
      progress.explored3DDevices = explored3DDevices;
      res.json({
        explored3DDevices,
        achievements: computeAchievements(progress),
      });
    }),
  );

  app.post(
    '/api/student/library-favorite',
    requireStudent,
    asyncHandler(async (req, res) => {
      const docId = sanitizeText(req.body?.docId, 80);
      if (!docId || !/^[a-z0-9_-]+$/i.test(docId)) {
        res.status(400).json({ error: 'Invalid document ID.' });
        return;
      }
      const ctx = req.auth!;
      const row = await loadProgressRow(ctx.dbClient, ctx.userId);
      const list = [...(row?.library_favorites ?? [])];
      const idx = list.indexOf(docId);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(docId);
      await saveProgressRow(ctx, { library_favorites: list });
      res.json({ libraryFavorites: list });
    }),
  );

  app.post(
    '/api/student/challenge',
    requireStudent,
    asyncHandler(async (req, res) => {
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
      const ctx = req.auth!;
      const writer = createSupabaseServiceClient() ?? ctx.dbClient;

      const existingRes = await ctx.dbClient
        .from('challenge_submissions')
        .select('points_earned')
        .eq('student_id', ctx.userId)
        .eq('challenge_id', challengeId)
        .maybeSingle();

      const existingPts =
        existingRes.data && typeof existingRes.data.points_earned !== 'undefined'
          ? Number(existingRes.data.points_earned)
          : null;

      if (existingPts === null) {
        await writer.from('challenge_submissions').insert({
          student_id: ctx.userId,
          challenge_id: challengeId,
          points_earned: pointsEarned,
          max_points: maxPoints,
          completed_at: new Date().toISOString(),
        });
      } else if (pointsEarned >= existingPts) {
        await writer
          .from('challenge_submissions')
          .update({
            points_earned: pointsEarned,
            max_points: maxPoints,
            completed_at: new Date().toISOString(),
          })
          .eq('student_id', ctx.userId)
          .eq('challenge_id', challengeId);
      }

      const progress = await loadStudentProgress(ctx);
      res.json({
        challengeResults: progress.challengeResults,
        achievements: progress.achievements,
      });
    }),
  );

  // ---- Fault Simulation Routes ----
  app.get('/api/faults', (_req, res) => {
    const scenarios = getAllFaultScenarios().map(toPublicFaultScenario);
    res.json({ scenarios });
  });

  app.post(
    '/api/faults/:scenarioId/submit',
    asyncHandler(async (req, res) => {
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
      const ctx = await getAuthenticatedContext(req, res);
      let saved = false;
      let achievements: string[] | undefined;

      if (ctx) {
        const { error } = await ctx.dbClient.from('device_simulations').insert({
          student_id: ctx.userId,
          scenario_id: scenario.id,
          category: scenario.category,
          is_correct: isCorrect,
          points_earned: isCorrect ? scenario.points : 0,
        });
        saved = !error;
        if (saved) {
          const prog = await loadStudentProgress(ctx);
          achievements = prog.achievements;
        }
      }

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
        saved,
      };

      res.json({ attempt, achievements });
    }),
  );

  // ---- University Examination Center (L1 - M2) ----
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

  app.post(
    '/api/exams/:level/submit',
    asyncHandler(async (req, res) => {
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
      const ctx = await getAuthenticatedContext(req, res);

      let saved = false;
      let attemptId = `exm_${crypto.randomUUID()}`;
      let achievements: string[] | undefined;

      if (ctx) {
        const ins = await ctx.dbClient
          .from('examination_attempts')
          .insert({
            student_id: ctx.userId,
            level,
            score_out_of_20: scoreOutOf20,
            points_earned: pointsEarned,
            max_points: maxPoints,
            passed,
            duration_seconds: durationSeconds,
            corrections_json: corrections,
          })
          .select('id')
          .maybeSingle();

        saved = !ins.error;
        if (ins.data?.id) attemptId = String(ins.data.id);
        if (saved) {
          const prog = await loadStudentProgress(ctx);
          achievements = prog.achievements;
        }
      }

      const attempt: ExamAttemptResult = {
        id: attemptId,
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
        saved,
        corrections,
      };

      res.json({ attempt, achievements });
    }),
  );

  // ---- Server-Verified Digital Certificates ----
  app.post(
    '/api/certificates/issue',
    requireStudent,
    asyncHandler(async (req, res) => {
      const deviceId = sanitizeText(req.body?.deviceId, 40);
      const device = getDeviceById(deviceId);
      if (!device) {
        res.status(404).json({ error: 'Device module not found.' });
        return;
      }

      const ctx = req.auth!;
      const progress = await loadStudentProgress(ctx);
      const lessonDone = progress.completedLessons.includes(deviceId);
      const deviceAttempts = progress.attempts.filter((a) => a.deviceId === deviceId);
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

      const writer = createSupabaseServiceClient() ?? ctx.dbClient;
      const existing = (progress.issuedCertificates ?? []).find((c) => c.deviceId === deviceId);
      if (existing) {
        if (bestScore !== null && (existing.scoreOutOf20 === null || bestScore > existing.scoreOutOf20)) {
          existing.scoreOutOf20 = bestScore;
          existing.verifiedBy =
            lessonDone && quizPassed ? 'both' : quizPassed ? 'quiz-pass' : 'lesson-completion';
          await writer
            .from('certificates')
            .update({ score_out_of_20: bestScore, verified_by: existing.verifiedBy })
            .eq('reference', existing.reference);
        }
        res.json({ certificate: existing });
        return;
      }

      const hashPart = crypto
        .createHash('sha256')
        .update(`${ctx.userId}:${deviceId}:${Date.now()}`)
        .digest('hex')
        .slice(0, 8)
        .toUpperCase();
      const reference = `MDA-${hashPart.slice(0, 4)}-${hashPart.slice(4, 8)}`;

      const cert: IssuedCertificate = {
        reference,
        studentId: ctx.userId,
        studentName: ctx.profile.fullName,
        deviceId,
        courseTitle: device.title,
        scoreOutOf20: bestScore,
        issuedAt: new Date().toISOString(),
        verifiedBy: lessonDone && quizPassed ? 'both' : quizPassed ? 'quiz-pass' : 'lesson-completion',
      };

      const { error } = await writer.from('certificates').insert({
        reference: cert.reference,
        student_id: cert.studentId,
        student_name: cert.studentName,
        device_id: cert.deviceId,
        course_title_json: cert.courseTitle,
        score_out_of_20: cert.scoreOutOf20,
        verified_by: cert.verifiedBy,
        issued_at: cert.issuedAt,
      });

      if (error) {
        // Fallback so certificate stays verifiable if SUPABASE_SERVICE_ROLE_KEY is unset under strict RLS
        console.warn('Supabase certificate insert skipped (check SUPABASE_SERVICE_ROLE_KEY):', error.message);
        store.certificates = [cert, ...(store.certificates ?? [])];
        saveStore(store);
      }

      logActivity('certificate_issued', `${reference} issued for ${device.code}`);
      saveStore(store);
      res.status(201).json({ certificate: cert });
    }),
  );

  app.get(
    '/api/certificates/verify/:reference',
    asyncHandler(async (req, res) => {
      const reference = sanitizeText(req.params.reference, 30).toUpperCase();

      if (isSupabaseAuthConfigured()) {
        const serviceClient = createSupabaseServiceClient();
        if (serviceClient) {
          const { data } = await serviceClient
            .from('certificates')
            .select('reference, student_name, course_title_json, score_out_of_20, verified_by, issued_at')
            .eq('reference', reference)
            .maybeSingle();
          if (data) {
            const cert = mapCertificateRow(data as CertificateRow);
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
            return;
          }
        } else {
          const rpcRes = await createSupabaseClient().rpc('get_public_certificate', {
            p_reference: reference,
          });
          if (!rpcRes.error && Array.isArray(rpcRes.data) && rpcRes.data[0]) {
            const cert = mapCertificateRow(rpcRes.data[0] as CertificateRow);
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
            return;
          }
        }
      }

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
    }),
  );

  // ---- AI Biomedical Tutor (Server-Side Gemini Interactions API) ----
  app.get('/api/tutor/status', (_req, res) => {
    res.json({
      configured: isGeminiConfigured(),
      model: 'gemini-helium',
    });
  });

  app.post('/api/tutor/chat', async (req, res) => {
    const message = sanitizeText(req.body?.message, 1500);
    const level = normalizeAcademicLevel(req.body?.level || 'L2');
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

      const reply = (interaction as { output_text?: string }).output_text?.trim() || '';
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

  // ---- Public Quiz Delivery ----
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

  app.post(
    '/api/quizzes/:deviceId/submit',
    asyncHandler(async (req, res) => {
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

      const ctx = await getAuthenticatedContext(req, res);
      let previousAttemptScore: number | null = null;
      let previousBestScore: number | null = null;
      let improvementDelta: number | null = null;
      let saved = false;
      let attemptId = `att_${crypto.randomUUID()}`;
      let achievements: string[] | undefined;

      if (ctx) {
        const priorRes = await ctx.dbClient
          .from('student_answers')
          .select('score_out_of_20')
          .eq('student_id', ctx.userId)
          .eq('device_id', deviceId)
          .order('submitted_at', { ascending: false })
          .limit(30);

        if (!priorRes.error && Array.isArray(priorRes.data) && priorRes.data.length > 0) {
          const scores = priorRes.data.map((r) => Number(r.score_out_of_20));
          previousAttemptScore = scores[0];
          previousBestScore = Math.max(...scores);
          improvementDelta = Math.round((scoreOutOf20 - previousAttemptScore) * 100) / 100;
        }

        const ins = await ctx.dbClient
          .from('student_answers')
          .insert({
            student_id: ctx.userId,
            device_id: deviceId,
            score_out_of_20: scoreOutOf20,
            percentage,
            passed,
            duration_seconds: durationSeconds,
            corrections_json: corrections,
          })
          .select('id')
          .maybeSingle();

        saved = !ins.error;
        if (ins.data?.id) attemptId = String(ins.data.id);

        if (passed) {
          const row = await loadProgressRow(ctx.dbClient, ctx.userId);
          const completedLessons = Array.from(new Set([...(row?.completed_lessons ?? []), deviceId]));
          await saveProgressRow(ctx, { completed_lessons: completedLessons });
        }

        if (saved) {
          const prog = await loadStudentProgress(ctx);
          achievements = prog.achievements;
        }
      }

      const attempt: QuizAttemptResult = {
        id: attemptId,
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
        saved,
        corrections,
      };

      res.json({ attempt, achievements });
    }),
  );

  // ---- Server-Protected Exclusive Administration Routes ----
  app.get(
    '/api/admin/status',
    asyncHandler(async (req, res) => {
      const configured = isSupabaseAuthConfigured();
      if (!configured) {
        res.json({ configured: false, authenticated: false, authorized: false });
        return;
      }
      const ctx = await getAuthenticatedContext(req, res);
      const authorized = isAuthorizedAdminContext(ctx);
      if (ctx && !authorized && ctx.email.toLowerCase() === AUTHORIZED_ADMIN_EMAIL) {
        const diag = await fetchProfileRowDetailed(ctx.dbClient, ctx.userId);
        console.warn('Admin status mismatch for authorized email:', {
          profileFound: Boolean(diag.row),
          profileRole: diag.row?.role ?? null,
          errorCode: diag.errorCode,
          errorMessage: diag.errorMessage,
          hasServiceKey: Boolean(createSupabaseServiceClient()),
        });
        res.json({
          configured: true,
          authenticated: true,
          authorized: false,
          diag: {
            profileFound: Boolean(diag.row),
            profileRole: diag.row?.role ?? null,
            errorCode: diag.errorCode,
            hasServiceKey: Boolean(createSupabaseServiceClient()),
          },
        });
        return;
      }
      res.json({
        configured: true,
        authenticated: Boolean(ctx),
        authorized,
      });
    }),
  );

  const fetchAllProfilesForAdmin = async (
    primaryClient: SupabaseClient,
  ): Promise<{ rows: ProfileRow[]; errorCode: string | null; errorMessage: string | null }> => {
    const attempt = async (
      target: SupabaseClient,
    ): Promise<{ rows: ProfileRow[]; errorCode: string | null; errorMessage: string | null }> => {
      const queries: Array<{ select: string; orderByCreated?: boolean }> = [
        { select: 'id, email, full_name, institution, role, academic_level, created_at', orderByCreated: true },
        { select: 'id, full_name, institution, role, academic_level, created_at', orderByCreated: true },
        { select: 'id, email, full_name, institution, role, academic_level', orderByCreated: false },
        { select: 'id, full_name, institution, role, academic_level', orderByCreated: false },
        { select: 'id, email, full_name, role', orderByCreated: false },
        { select: 'id, full_name, role', orderByCreated: false },
        { select: 'id, role', orderByCreated: false },
      ];

      let lastCode: string | null = null;
      let lastMessage: string | null = null;

      for (const q of queries) {
        let builder = target.from('profiles').select(q.select);
        if (q.orderByCreated) {
          builder = builder.order('created_at', { ascending: false });
        }
        const res = await builder;
        if (!res.error && Array.isArray(res.data)) {
          return { rows: res.data as unknown as ProfileRow[], errorCode: null, errorMessage: null };
        }
        lastCode = res.error?.code || null;
        lastMessage = res.error?.message || null;
        // Only continue falling back on missing-column / schema-cache errors
        if (lastCode !== '42703' && lastCode !== 'PGRST204' && !(lastMessage || '').toLowerCase().includes('column')) {
          break;
        }
      }
      return { rows: [], errorCode: lastCode, errorMessage: lastMessage };
    };

    const primary = await attempt(primaryClient);
    if (!primary.errorMessage && primary.rows.length > 0) {
      return primary;
    }

    const serviceClient = createSupabaseServiceClient();
    if (serviceClient) {
      const fallback = await attempt(serviceClient);
      if (!fallback.errorMessage && fallback.rows.length > 0) {
        return fallback;
      }
      if (fallback.errorMessage) {
        console.error('Admin fetchAllProfiles fallback error:', fallback.errorCode || null, fallback.errorMessage);
        return fallback;
      }
    }

    if (primary.errorMessage) {
      console.error('Admin fetchAllProfiles error:', primary.errorCode || null, primary.errorMessage);
    }
    return primary;
  };

  app.get(
    '/api/admin/overview',
    requireAdmin,
    asyncHandler(async (req, res) => {
      const adminClient = getAdminDbClient(req.auth!);
      const serviceClient = createSupabaseServiceClient();
      const [profilesResult, answersRes, examsRes, faultsRes, challengesRes, certsRes] =
        await Promise.all([
          fetchAllProfilesForAdmin(adminClient),
          adminClient.from('student_answers').select('score_out_of_20'),
          adminClient.from('examination_attempts').select('id'),
          adminClient.from('device_simulations').select('id'),
          adminClient.from('challenge_submissions').select('id'),
          adminClient.from('certificates').select('reference'),
        ]);

      const authMetaById = new Map<string, { email: string; meta: Record<string, unknown> }>();
      if (serviceClient) {
        const listRes = await serviceClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
        if (!listRes.error && Array.isArray(listRes.data?.users)) {
          for (const u of listRes.data.users) {
            if (u.id) {
              authMetaById.set(u.id, {
                email: (u.email || '').toLowerCase(),
                meta: (u.user_metadata ?? {}) as Record<string, unknown>,
              });
            }
          }
        }
      }

      const isAdminAccount = (id: string, email: string, role?: string | null): boolean => {
        if (id === req.auth!.userId) return true;
        if (role === 'admin' && resolveRole(email) === 'admin') return true;
        if (resolveRole(email) === 'admin') return true;
        return false;
      };

      const mergedLevels = new Map<string, AcademicLevel>();
      for (const p of profilesResult.rows) {
        if (!p?.id) continue;
        const authInfo = authMetaById.get(p.id);
        const email = (p.email || authInfo?.email || '').toLowerCase();
        if (isAdminAccount(p.id, email, p.role)) continue;
        const rawLevel = p.academic_level ?? authInfo?.meta?.academic_level;
        mergedLevels.set(p.id, normalizeAcademicLevel(rawLevel));
      }
      for (const [uid, info] of authMetaById.entries()) {
        if (mergedLevels.has(uid)) continue;
        if (isAdminAccount(uid, info.email, null)) continue;
        mergedLevels.set(uid, normalizeAcademicLevel(info.meta.academic_level));
      }

      const answers = !answersRes.error && Array.isArray(answersRes.data) ? answersRes.data : [];
      const avgScore =
        answers.length > 0
          ? Math.round(
              (answers.reduce((acc, a) => acc + Number(a.score_out_of_20 ?? 0), 0) / answers.length) *
                100,
            ) / 100
          : 0;

      const levelStats: Record<AcademicLevel, number> = { L1: 0, L2: 0, L3: 0, M1: 0, M2: 0 };
      for (const lvl of mergedLevels.values()) {
        levelStats[lvl] += 1;
      }

      const dbCertRefs = new Set(
        (!certsRes.error && Array.isArray(certsRes.data) ? certsRes.data : []).map((c) =>
          String((c as { reference: string }).reference),
        ),
      );
      const extraCerts = (store.certificates ?? []).filter((c) => !dbCertRefs.has(c.reference)).length;

      res.json({
        stats: {
          studentCount: mergedLevels.size,
          totalQuizAttempts: answers.length,
          averageQuizScore: avgScore,
          totalExamAttempts: !examsRes.error && Array.isArray(examsRes.data) ? examsRes.data.length : 0,
          totalFaultAttempts: !faultsRes.error && Array.isArray(faultsRes.data) ? faultsRes.data.length : 0,
          challengeCompletionsCount:
            !challengesRes.error && Array.isArray(challengesRes.data) ? challengesRes.data.length : 0,
          totalCertificates: dbCertRefs.size + extraCerts,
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
    }),
  );

  app.get(
    '/api/admin/students',
    requireAdmin,
    asyncHandler(async (req, res) => {
      const adminClient = getAdminDbClient(req.auth!);
      const serviceClient = createSupabaseServiceClient();

      const profilesResult = await fetchAllProfilesForAdmin(adminClient);
      const profileRows = profilesResult.rows;

      const [progRes, answersRes, examsRes, challengesRes, certsRes] = await Promise.all([
        adminClient.from('student_progress').select('student_id, completed_lessons'),
        adminClient.from('student_answers').select('student_id'),
        adminClient.from('examination_attempts').select('student_id'),
        adminClient.from('challenge_submissions').select('student_id'),
        adminClient.from('certificates').select('student_id'),
      ]);

      // Optional auth.users lookup when service role key is present
      const authUserMap = new Map<string, User>();
      if (serviceClient) {
        const listRes = await serviceClient.auth.admin.listUsers({ page: 1, perPage: 1000 });
        if (!listRes.error && Array.isArray(listRes.data?.users)) {
          for (const u of listRes.data.users) {
            if (u.id) authUserMap.set(u.id, u);
          }
        }
      }

      const lessonsMap = new Map<string, number>();
      for (const r of (!progRes.error && Array.isArray(progRes.data) ? progRes.data : []) as Array<{
        student_id: string;
        completed_lessons?: string[];
      }>) {
        lessonsMap.set(r.student_id, Array.isArray(r.completed_lessons) ? r.completed_lessons.length : 0);
      }

      const countByStudent = (rows: unknown): Map<string, number> => {
        const m = new Map<string, number>();
        if (!Array.isArray(rows)) return m;
        for (const r of rows as Array<{ student_id?: string }>) {
          if (!r?.student_id) continue;
          m.set(r.student_id, (m.get(r.student_id) ?? 0) + 1);
        }
        return m;
      };

      const attemptsMap = countByStudent(!answersRes.error ? answersRes.data : []);
      const examsMap = countByStudent(!examsRes.error ? examsRes.data : []);
      const challengesMap = countByStudent(!challengesRes.error ? challengesRes.data : []);
      const certsMap = countByStudent(!certsRes.error ? certsRes.data : []);

      const seenIds = new Set<string>();
      const students = profileRows.map((p) => {
        seenIds.add(p.id);
        const authUser = authUserMap.get(p.id);
        const meta = (authUser?.user_metadata ?? {}) as Record<string, unknown>;
        const email = (p.email || authUser?.email || '').toLowerCase();
        const fullName =
          sanitizeText(p.full_name, 100) ||
          sanitizeText(meta.full_name, 100) ||
          (email ? email.split('@')[0] : 'Student');
        return {
          id: p.id,
          fullName,
          email,
          institution: p.institution || sanitizeText(meta.institution, 120) || '',
          role: p.role === 'admin' && resolveRole(email) === 'admin' ? 'admin' : 'student',
          academicLevel: normalizeAcademicLevel(p.academic_level ?? meta.academic_level),
          createdAt: p.created_at || authUser?.created_at || new Date().toISOString(),
          completedLessonsCount: lessonsMap.get(p.id) ?? 0,
          attemptsCount: attemptsMap.get(p.id) ?? 0,
          examsCount: examsMap.get(p.id) ?? 0,
          challengesCount: challengesMap.get(p.id) ?? 0,
          certificatesCount: certsMap.get(p.id) ?? 0,
        };
      });

      // Include any auth.users accounts that do not yet have a public.profiles row
      for (const [uid, u] of authUserMap.entries()) {
        if (seenIds.has(uid)) continue;
        const meta = (u.user_metadata ?? {}) as Record<string, unknown>;
        const email = (u.email || '').toLowerCase();
        students.push({
          id: uid,
          fullName:
            sanitizeText(meta.full_name, 100) ||
            (email ? email.split('@')[0] : 'Student'),
          email,
          institution: sanitizeText(meta.institution, 120) || '',
          role:
            uid === req.auth!.userId && req.auth!.dbRole === 'admin' && resolveRole(email) === 'admin'
              ? 'admin'
              : 'student',
          academicLevel: normalizeAcademicLevel(meta.academic_level),
          createdAt: u.created_at || new Date().toISOString(),
          completedLessonsCount: lessonsMap.get(uid) ?? 0,
          attemptsCount: attemptsMap.get(uid) ?? 0,
          examsCount: examsMap.get(uid) ?? 0,
          challengesCount: challengesMap.get(uid) ?? 0,
          certificatesCount: certsMap.get(uid) ?? 0,
        });
      }

      res.json({
        students,
        ...(profilesResult.errorMessage
          ? { warning: `${profilesResult.errorCode ? `${profilesResult.errorCode}: ` : ''}${profilesResult.errorMessage}` }
          : {}),
      });
    }),
  );

  app.delete(
    '/api/admin/students/:id',
    requireAdmin,
    asyncHandler(async (req, res) => {
      const id = sanitizeText(req.params.id, 80);
      if (id === req.auth!.userId) {
        res.status(400).json({ error: 'Cannot delete the authorized administrator account.' });
        return;
      }

      const adminClient = getAdminDbClient(req.auth!);
      const targetRow = await fetchProfileRow(adminClient, id);
      const targetEmail = (targetRow?.email || '').toLowerCase();
      if (targetEmail === AUTHORIZED_ADMIN_EMAIL) {
        res.status(400).json({ error: 'Cannot delete the authorized administrator account.' });
        return;
      }

      const serviceClient = createSupabaseServiceClient();
      if (serviceClient) {
        const authUser = await serviceClient.auth.admin.getUserById(id);
        if (authUser.data?.user?.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL) {
          res.status(400).json({ error: 'Cannot delete the authorized administrator account.' });
          return;
        }
        const delAuth = await serviceClient.auth.admin.deleteUser(id);
        if (delAuth.error) {
          res.status(502).json({ error: delAuth.error.message || 'Unable to delete Supabase user.' });
          return;
        }
      } else {
        const delProfile = await adminClient.from('profiles').delete().eq('id', id);
        if (delProfile.error) {
          res.status(502).json({ error: delProfile.error.message || 'Unable to delete profile.' });
          return;
        }
      }

      logActivity('student_deleted', `Removed student account ${id}`);
      saveStore(store);
      res.json({ ok: true });
    }),
  );

  app.get(
    '/api/admin/certificates',
    requireAdmin,
    asyncHandler(async (req, res) => {
      const adminClient = getAdminDbClient(req.auth!);
      const dbRes = await adminClient
        .from('certificates')
        .select('reference, student_id, student_name, device_id, course_title_json, score_out_of_20, verified_by, issued_at')
        .order('issued_at', { ascending: false });

      const dbCerts =
        !dbRes.error && Array.isArray(dbRes.data)
          ? (dbRes.data as CertificateRow[]).map(mapCertificateRow)
          : [];
      const dbRefs = new Set(dbCerts.map((c) => c.reference));
      const merged = [
        ...dbCerts,
        ...(store.certificates ?? []).filter((c) => !dbRefs.has(c.reference)),
      ].sort((a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime());

      res.json({ certificates: merged });
    }),
  );

  app.delete(
    '/api/admin/certificates/:reference',
    requireAdmin,
    asyncHandler(async (req, res) => {
      const reference = sanitizeText(req.params.reference, 30).toUpperCase();
      const adminClient = getAdminDbClient(req.auth!);
      const delRes = await adminClient.from('certificates').delete().eq('reference', reference);

      const before = (store.certificates ?? []).length;
      store.certificates = (store.certificates ?? []).filter((c) => c.reference !== reference);

      if (delRes.error && store.certificates.length === before) {
        res.status(404).json({ error: 'Certificate not found.' });
        return;
      }

      logActivity('certificate_revoked', `Revoked certificate ${reference}`);
      saveStore(store);
      res.json({ ok: true });
    }),
  );

  app.post('/api/admin/courses', requireAdmin, (req, res) => {
    const code = sanitizeText(req.body?.code, 30) || `CST-${Date.now().toString().slice(-4)}`;
    const titleText = sanitizeText(req.body?.title, 160);
    const summaryText = sanitizeText(req.body?.summary, 600);
    const principleText = sanitizeText(req.body?.operatingPrinciple, 1200);
    const safetyText = sanitizeText(req.body?.safetyNote, 400);
    const level = normalizeAcademicLevel(req.body?.level);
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
    const level = normalizeAcademicLevel(req.body?.level || 'M2');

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
  app.get(
    '/api/internal/overview',
    asyncHandler(async (req, res) => {
      const ctx = await getAuthenticatedContext(req, res);
      if (!isAuthorizedAdminContext(ctx) && !isInternalAdminKeyValid(req)) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }

      let studentCount = 0;
      let totalQuizAttempts = 0;
      const client = createSupabaseServiceClient() ?? ctx?.dbClient ?? null;
      if (client) {
        const [pRes, aRes] = await Promise.all([
          client.from('profiles').select('id', { count: 'exact', head: true }),
          client.from('student_answers').select('id', { count: 'exact', head: true }),
        ]);
        studentCount = pRes.count ?? 0;
        totalQuizAttempts = aRes.count ?? 0;
      }
      res.json({ studentCount, totalQuizAttempts });
    }),
  );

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
