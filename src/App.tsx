import { useEffect, useState } from 'react';
import type { AppView, Language } from './types/academy.ts';
import { getDeviceById } from './data/devices/index.ts';
import { UI_TEXT, pickText } from './data/i18n.ts';
import { AuthProvider } from './context/AuthContext.tsx';
import { Header } from './components/Header.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { CatalogView } from './components/CatalogView.tsx';
import { LessonView } from './components/LessonView.tsx';
import { QuizView } from './components/QuizView.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { GlossaryView } from './components/GlossaryView.tsx';
import { FlashcardsView } from './components/FlashcardsView.tsx';
import { CertificateView } from './components/CertificateView.tsx';

function AcademyShell() {
  const [lang, setLang] = useState<Language>('fr');
  const [activeView, setActiveView] = useState<AppView>('catalog');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Sync HTML lang and RTL direction for seamless French / Arabic experience
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const navigate = (view: AppView) => {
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
    <div className="min-h-screen flex flex-col bg-[#F6F9FC] text-[#0F1F33]">
      <Header
        lang={lang}
        activeView={activeView}
        onNavigate={navigate}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* Quiet secondary workspace language strip directly below header */}
      <div className="no-print border-b border-[#EBF1F6] bg-[#FBFDFF]">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-4 py-1.5 sm:px-6 lg:px-8">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-1 rounded-md bg-[#EBF1F6] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-white text-[#0A5C8A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0B2545]'
              }`}
            >
              Français
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-white text-[#0A5C8A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0B2545]'
              }`}
            >
              العربية
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {activeView === 'catalog' && (
          <CatalogView
            lang={lang}
            onOpenLesson={openLesson}
            onOpenQuiz={openQuiz}
            onGoToQuizzes={() => navigate('quizzes')}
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

        {activeView === 'dashboard' && (
          <DashboardView
            lang={lang}
            onOpenAuth={() => setAuthModalOpen(true)}
            onOpenLesson={openLesson}
            onStartQuiz={openQuiz}
            onOpenCertificate={openCertificate}
          />
        )}

        {activeView === 'glossary' && <GlossaryView lang={lang} />}

        {activeView === 'flashcards' && <FlashcardsView lang={lang} />}

        {activeView === 'certificate' && selectedDevice && (
          <CertificateView
            device={selectedDevice}
            lang={lang}
            onBack={() => navigate('dashboard')}
          />
        )}
      </main>

      <footer className="no-print border-t border-[#DDE7F0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <strong className="text-[#0B2545]">{UI_TEXT.brand}</strong> ·{' '}
            {pickText(UI_TEXT.footer.note, lang)}
          </p>
          <p>© {new Date().getFullYear()} {UI_TEXT.brand}</p>
        </div>
      </footer>

      <AuthModal
        isOpen={authModalOpen}
        lang={lang}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AcademyShell />
    </AuthProvider>
  );
}
