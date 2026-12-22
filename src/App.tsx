import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type {
  AnnouncementItem,
  AppView,
  CustomCourseItem,
  Language,
  LeaderboardEntry,
  LibraryDocument,
  ResearchAssignmentItem,
} from './types/academy.ts';
import { getDeviceById } from './data/devices/index.ts';
import { UI_TEXT, pickText } from './data/i18n.ts';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { Header } from './components/Header.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { CatalogView } from './components/CatalogView.tsx';
import { LessonView } from './components/LessonView.tsx';
import { QuizView } from './components/QuizView.tsx';
import { SimulatorView } from './components/SimulatorView.tsx';
import { ChallengesView } from './components/ChallengesView.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { FlashcardsView } from './components/FlashcardsView.tsx';
import { CertificateView } from './components/CertificateView.tsx';
import { FaultSimulatorView } from './components/FaultSimulatorView.tsx';
import { TutorView } from './components/TutorView.tsx';
import { ExamCenterView } from './components/ExamCenterView.tsx';
import { LibraryView } from './components/LibraryView.tsx';
import { AdminView } from './components/AdminView.tsx';
import { AdminRoute } from './components/AdminRoute.tsx';

// Lazy-load the heavy Three.js 3D Laboratory chunk for fast initial page loads
const Lab3DView = lazy(() =>
  import('./components/Lab3DView.tsx').then((m) => ({ default: m.Lab3DView })),
);

const LANG_STORAGE_KEY = 'meddevice_lang';

function readInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'ar' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'fr';
}

function isAdminUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#/admin';
}

function AcademyShell() {
  const { isAdmin, isAuthenticated, sessionLoading } = useAuth();
  const [lang, setLang] = useState<Language>(readInitialLang);
  const [activeView, setActiveView] = useState<AppView>(() =>
    isAdminUrl() ? 'admin' : 'catalog',
  );
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [recoveryToken, setRecoveryToken] = useState<string | null>(null);

  // Capture Supabase password recovery token from URL hash into React memory, then clear URL
  useEffect(() => {
    const rawHash = window.location.hash;
    if (!rawHash || !rawHash.includes('type=recovery') || !rawHash.includes('access_token=')) {
      return;
    }
    const params = new URLSearchParams(rawHash.replace(/^#/, ''));
    const token = params.get('access_token');
    const type = params.get('type');
    if (type === 'recovery' && token) {
      setRecoveryToken(token);
      setAuthModalOpen(true);
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [customCourses, setCustomCourses] = useState<CustomCourseItem[]>([]);
  const [customDocuments, setCustomDocuments] = useState<LibraryDocument[]>([]);
  const [researchAssignments, setResearchAssignments] = useState<ResearchAssignmentItem[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  const loadPublicContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content/public');
      if (!res.ok) return;
      const data = (await res.json()) as {
        announcements?: AnnouncementItem[];
        customCourses?: CustomCourseItem[];
        customDocuments?: LibraryDocument[];
        researchAssignments?: ResearchAssignmentItem[];
        leaderboard?: LeaderboardEntry[];
      };
      setAnnouncements(data.announcements ?? []);
      setCustomCourses(data.customCourses ?? []);
      setCustomDocuments(data.customDocuments ?? []);
      setResearchAssignments(data.researchAssignments ?? []);
      setLeaderboard(data.leaderboard ?? []);
    } catch {
      // Keep UI functional offline
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  // Sync HTML lang, RTL/LTR direction, and persist UI language preference only
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const [adminNotice, setAdminNotice] = useState(false);

  const handleAdminRedirectLogin = useCallback(() => {
    window.history.replaceState(null, '', '/');
    setActiveView('catalog');
    setAuthModalOpen(true);
  }, []);

  const handleAdminRedirectStudent = useCallback(() => {
    window.history.replaceState(null, '', '/');
    setActiveView('dashboard');
    setAdminNotice(true);
    window.setTimeout(() => setAdminNotice(false), 4000);
  }, []);

  // Listen to browser back/forward history changes targeting /admin
  useEffect(() => {
    const onPopState = () => {
      if (isAdminUrl()) {
        setActiveView('admin');
      }
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Immediately exit /admin view if admin logs out
  useEffect(() => {
    if (!sessionLoading && activeView === 'admin' && !isAuthenticated) {
      if (isAdminUrl()) {
        window.history.replaceState(null, '', '/');
      }
      setActiveView('catalog');
    }
  }, [activeView, isAuthenticated, sessionLoading]);

  const navigate = (view: AppView) => {
    if (view === 'admin' && !isAdmin) {
      if (!isAuthenticated) {
        handleAdminRedirectLogin();
      } else {
        handleAdminRedirectStudent();
      }
      return;
    }
    if (view === 'admin') {
      window.history.replaceState(null, '', '/admin');
    } else if (isAdminUrl()) {
      window.history.replaceState(null, '', '/');
    }
    setActiveView(view);
    if (view === 'quizzes') {
      setSelectedDeviceId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    setActiveView('lesson');
  };

  const openQuiz = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCertificate = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    setActiveView('certificate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedDevice = selectedDeviceId ? getDeviceById(selectedDeviceId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0F1F33] dark:bg-[#081220] dark:text-[#F1F5F9] transition-colors duration-200">
      <Header
        lang={lang}
        onLangChange={setLang}
        activeView={activeView}
        onNavigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="flex-1">
        {adminNotice && (
          <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200">
              {lang === 'fr'
                ? 'Accès réservé à l’administrateur autorisé.'
                : lang === 'ar'
                  ? 'هذا القسم مخصص للمسؤول المعتمد فقط.'
                  : 'Access restricted to the authorized administrator.'}
            </div>
          </div>
        )}
        {activeView === 'catalog' && (
          <CatalogView
            lang={lang}
            announcements={announcements}
            customCourses={customCourses}
            researchAssignments={researchAssignments}
            onOpenLesson={openLesson}
            onOpenQuiz={openQuiz}
            onGoToSimulator={() => navigate('simulator')}
            onGoToChallenges={() => navigate('challenges')}
            onNavigate={navigate}
          />
        )}

        {activeView === 'lesson' && selectedDevice && (
          <LessonView
            device={selectedDevice}
            lang={lang}
            onBack={() => navigate('catalog')}
            onOpenLesson={openLesson}
            onStartQuiz={openQuiz}
            onOpenCertificate={openCertificate}
          />
        )}

        {(activeView === 'quizzes' || activeView === 'quiz') && (
          <QuizView
            lang={lang}
            selectedDeviceId={activeView === 'quiz' ? selectedDeviceId : null}
            onSelectDevice={openQuiz}
            onBackToLesson={openLesson}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeView === 'lab3d' && (
          <Suspense
            fallback={
              <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
                Loading 3D Medical Device Laboratory…
              </div>
            }
          >
            <Lab3DView lang={lang} onOpenLesson={openLesson} />
          </Suspense>
        )}

        {activeView === 'simulator' && (
          <SimulatorView
            lang={lang}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeView === 'faults' && (
          <FaultSimulatorView
            lang={lang}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeView === 'tutor' && <TutorView lang={lang} />}

        {activeView === 'exams' && (
          <ExamCenterView
            lang={lang}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeView === 'library' && (
          <LibraryView lang={lang} customDocuments={customDocuments} />
        )}

        {activeView === 'challenges' && (
          <ChallengesView
            lang={lang}
            leaderboard={leaderboard}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView
            lang={lang}
            onOpenAuth={() => setAuthModalOpen(true)}
            onOpenLesson={openLesson}
            onStartQuiz={openQuiz}
            onOpenCertificate={openCertificate}
            onGoToSimulator={() => navigate('simulator')}
            onGoToChallenges={() => navigate('challenges')}
            onNavigate={navigate}
          />
        )}

        {activeView === 'flashcards' && <FlashcardsView lang={lang} />}

        {activeView === 'certificate' && selectedDevice && (
          <CertificateView
            device={selectedDevice}
            lang={lang}
            onBack={() => navigate('dashboard')}
          />
        )}

        {activeView === 'admin' && (
          <AdminRoute
            lang={lang}
            onRedirectLogin={handleAdminRedirectLogin}
            onRedirectStudent={handleAdminRedirectStudent}
          >
            <AdminView
              lang={lang}
              onContentUpdated={() => void loadPublicContent()}
            />
          </AdminRoute>
        )}
      </main>

      <footer className="no-print border-t border-[#DDE7F0] bg-white dark:border-[#1E334D] dark:bg-[#0F1E31] transition-colors duration-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-[#64748B] dark:text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-md bg-white px-1.5 py-0.5 shrink-0 dark:ring-1 dark:ring-white/10">
              <img
                src="/assets/aistudio/Logo_MedDevice_Academy_bleu_cyan_8b21aa01.png"
                alt={UI_TEXT.brand}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p>{pickText(UI_TEXT.footer.note, lang)}</p>
          </div>
          <p>© {new Date().getFullYear()} {UI_TEXT.brand}</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        lang={lang}
        recoveryToken={recoveryToken}
        onRecoveryComplete={() => setRecoveryToken(null)}
        onClose={() => {
          setAuthModalOpen(false);
          setRecoveryToken(null);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AcademyShell />
      </AuthProvider>
    </ThemeProvider>
  );
}
