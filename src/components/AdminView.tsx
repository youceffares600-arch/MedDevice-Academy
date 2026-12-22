import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Check,
  FilePlus2,
  LogOut,
  Pencil,
  ShieldCheck,
  Trash2,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import type {
  AcademicLevel,
  AdminActivityItem,
  AnnouncementItem,
  CustomCourseItem,
  FaultScenario,
  IssuedCertificate,
  Language,
  LibraryDocument,
  ResearchAssignmentItem,
  UserRole,
} from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface AdminViewProps {
  lang: Language;
  onContentUpdated: () => void;
}

interface AdminStudentRow {
  id: string;
  fullName: string;
  email: string;
  institution: string;
  role?: UserRole;
  academicLevel?: AcademicLevel;
  createdAt: string;
  completedLessonsCount: number;
  attemptsCount: number;
  examsCount: number;
  challengesCount: number;
  certificatesCount: number;
}

type AdminTab =
  | 'overview'
  | 'courses'
  | 'research'
  | 'scenarios'
  | 'documents'
  | 'certificates'
  | 'announcements'
  | 'students';

export function AdminView({ lang, onContentUpdated }: AdminViewProps) {
  const { student, isAdmin, authHeaders, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [tab, setTab] = useState<AdminTab>('overview');

  const [stats, setStats] = useState<Record<string, number>>({});
  const [levelStats, setLevelStats] = useState<Record<AcademicLevel, number>>({
    L1: 0,
    L2: 0,
    L3: 0,
    M1: 0,
    M2: 0,
  });
  const [courses, setCourses] = useState<CustomCourseItem[]>([]);
  const [researchList, setResearchList] = useState<ResearchAssignmentItem[]>([]);
  const [documents, setDocuments] = useState<LibraryDocument[]>([]);
  const [scenarios, setScenarios] = useState<FaultScenario[]>([]);
  const [certificates, setCertificates] = useState<IssuedCertificate[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [activityLog, setActivityLog] = useState<AdminActivityItem[]>([]);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);

  // Inline create form states
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSummary, setCourseSummary] = useState('');
  const [courseLevel, setCourseLevel] = useState<AcademicLevel>('M1');
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editLevel, setEditLevel] = useState<AcademicLevel>('M1');

  const [resTitle, setResTitle] = useState('');
  const [resDesc, setResDesc] = useState('');
  const [resDeliverable, setResDeliverable] = useState('');
  const [resLevel, setResLevel] = useState<AcademicLevel>('M2');
  const [docTitle, setDocTitle] = useState('');
  const [docDesc, setDocDesc] = useState('');
  const [docUrl, setDocUrl] = useState('');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [scnTitle, setScnTitle] = useState('');
  const [scnContext, setScnContext] = useState('');
  const [scnCorrectOpt, setScnCorrectOpt] = useState('');
  const [scnAltOpt, setScnAltOpt] = useState('');
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [studentsWarning, setStudentsWarning] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    const headers = authHeaders();
    try {
      const [ovRes, stRes, ctRes] = await Promise.all([
        fetch('/api/admin/overview', { credentials: 'include', headers }),
        fetch('/api/admin/students', { credentials: 'include', headers }),
        fetch('/api/admin/certificates', { credentials: 'include', headers }),
      ]);
      if (ovRes.status === 401 || ovRes.status === 403) {
        setAccessDenied(true);
        return;
      }
      setAccessDenied(false);
      if (ovRes.ok) {
        const ov = (await ovRes.json()) as {
          stats: Record<string, number>;
          levelStats?: Record<AcademicLevel, number>;
          customCourses: CustomCourseItem[];
          researchAssignments?: ResearchAssignmentItem[];
          customDocuments: LibraryDocument[];
          customScenarios: FaultScenario[];
          announcements: AnnouncementItem[];
          activityLog: AdminActivityItem[];
        };
        setStats(ov.stats);
        if (ov.levelStats) setLevelStats(ov.levelStats);
        setCourses(ov.customCourses);
        setResearchList(ov.researchAssignments ?? []);
        setDocuments(ov.customDocuments);
        setScenarios(ov.customScenarios);
        setAnnouncements(ov.announcements);
        setActivityLog(ov.activityLog);
      }
      if (stRes.ok) {
        const st = (await stRes.json()) as { students: AdminStudentRow[]; warning?: string };
        setStudents(st.students ?? []);
        setStudentsWarning(st.warning ?? null);
      } else {
        setStudentsWarning(`HTTP ${stRes.status}`);
      }
      if (ctRes.ok) {
        const ct = (await ctRes.json()) as { certificates: IssuedCertificate[] };
        setCertificates(ct.certificates);
      }
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    if (!isAdmin) return;
    void loadDashboard();
  }, [isAdmin, loadDashboard]);

  const notify = (msg: string) => {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(null), 3500);
  };

  if (!isAdmin || accessDenied) {
    return null;
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
        Loading…
      </div>
    );
  }

  const startEditCourse = (c: CustomCourseItem) => {
    setEditingCourseId(c.id);
    setEditTitle(pickText(c.title, lang));
    setEditSummary(pickText(c.summary, lang));
    setEditLevel(c.level);
  };

  const tabLabel = (t: AdminTab): string => {
    if (t === 'research') return 'Research (M1/M2)';
    if (t === 'certificates') return 'Certificates';
    return pickText(UI_TEXT.admin.tabs[t], lang);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {pickText(UI_TEXT.nav.admin, lang)}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            {pickText(UI_TEXT.admin.title, lang)}
          </h1>
          <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.admin.subtitle, lang)}
            {student?.email ? ` · ${student.email}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void logout()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B2545] hover:border-[#0A5C8A] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#E2E8F0] cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          {pickText(UI_TEXT.nav.signOut, lang)}
        </button>
      </div>

      {actionMsg && (
        <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200">
          {actionMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            'overview',
            'courses',
            'research',
            'scenarios',
            'documents',
            'certificates',
            'announcements',
            'students',
          ] as AdminTab[]
        ).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === t
                ? 'bg-[#0B2545] text-white dark:bg-[#0D9488]'
                : 'border border-[#DDE7F0] bg-white text-[#334155] dark:border-[#1E334D] dark:bg-[#0F1E31] dark:text-[#CBD5E1]'
            }`}
          >
            {tabLabel(t)}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Students', value: stats.studentCount ?? 0 },
              { label: 'Quiz Attempts', value: stats.totalQuizAttempts ?? 0 },
              { label: 'Avg Quiz / 20', value: stats.averageQuizScore ?? 0 },
              { label: 'Exam Attempts (L1–M2)', value: stats.totalExamAttempts ?? 0 },
              { label: 'Challenge Completions', value: stats.challengeCompletionsCount ?? 0 },
              { label: 'Fault Diagnostics', value: stats.totalFaultAttempts ?? 0 },
              { label: 'Custom Scenarios', value: stats.customScenariosCount ?? 0 },
              { label: 'Verified Certificates', value: stats.totalCertificates ?? 0 },
            ].map((k) => (
              <div
                key={k.label}
                className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]"
              >
                <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">{k.label}</p>
                <p className="mt-1 text-2xl font-extrabold text-[#0B2545] dark:text-[#F8FAFC]">
                  {k.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]">
            <h2 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              Students by Academic Level (L1–M2)
            </h2>
            <div className="mt-3 grid grid-cols-5 gap-3">
              {(['L1', 'L2', 'L3', 'M1', 'M2'] as AcademicLevel[]).map((lvl) => (
                <div
                  key={lvl}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-center dark:border-[#1E334D] dark:bg-[#0B1628]"
                >
                  <p className="text-[11px] font-bold text-[#0D9488]">{lvl}</p>
                  <p className="mt-1 text-xl font-extrabold text-[#0B2545] dark:text-[#F8FAFC]">
                    {levelStats[lvl] ?? 0}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]">
            <h2 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              Platform Activity Log
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              {activityLog.length === 0 ? (
                <li className="text-[#64748B]">No recent actions logged.</li>
              ) : (
                activityLog.slice(0, 12).map((act) => (
                  <li
                    key={act.id}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-2 dark:border-[#162942]"
                  >
                    <span className="font-semibold text-[#0B2545] dark:text-[#E2E8F0]">
                      {act.action} — <span className="font-normal text-[#64748B]">{act.detail}</span>
                    </span>
                    <span className="text-[11px] text-[#94A3B8]">
                      {new Date(act.createdAt).toLocaleString()}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}

      {tab === 'courses' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch('/api/admin/courses', {
                method: 'POST',
                credentials: 'include',
                headers: authHeaders(),
                body: JSON.stringify({ title: courseTitle, summary: courseSummary, level: courseLevel }),
              });
              if (res.ok) {
                setCourseTitle('');
                setCourseSummary('');
                notify(`Custom course published (${courseLevel}).`);
                await loadDashboard();
                onContentUpdated();
              }
            }}
            className="space-y-3 rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              <BookOpen className="h-4 w-4 text-[#0D9488]" />
              Add Custom Course
            </h2>
            <select
              value={courseLevel}
              onChange={(e) => setCourseLevel(e.target.value as AcademicLevel)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs font-semibold dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            >
              {(['L1', 'L2', 'L3', 'M1', 'M2'] as AcademicLevel[]).map((lvl) => (
                <option key={lvl} value={lvl}>
                  Level {lvl}
                </option>
              ))}
            </select>
            <input
              required
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              placeholder="Course title"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <textarea
              required
              value={courseSummary}
              onChange={(e) => setCourseSummary(e.target.value)}
              placeholder="Educational summary"
              rows={3}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Publish Course
            </button>
          </form>

          <div className="space-y-2.5 lg:col-span-7">
            {courses.map((c) => {
              const isEditing = editingCourseId === c.id;
              return (
                <div
                  key={c.id}
                  className="rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]"
                >
                  {isEditing ? (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const res = await fetch(`/api/admin/courses/${encodeURIComponent(c.id)}`, {
                          method: 'PATCH',
                          credentials: 'include',
                          headers: authHeaders(),
                          body: JSON.stringify({
                            title: editTitle,
                            summary: editSummary,
                            level: editLevel,
                          }),
                        });
                        if (res.ok) {
                          setEditingCourseId(null);
                          notify(`Updated ${c.code}.`);
                          await loadDashboard();
                          onContentUpdated();
                        }
                      }}
                      className="space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0D9488]">{c.code}</span>
                        <select
                          value={editLevel}
                          onChange={(e) => setEditLevel(e.target.value as AcademicLevel)}
                          className="rounded border border-[#CBD5E1] px-2 py-1 text-[11px] font-bold dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#2DD4BF]"
                        >
                          {(['L1', 'L2', 'L3', 'M1', 'M2'] as AcademicLevel[]).map((lvl) => (
                            <option key={lvl} value={lvl}>
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        required
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
                      />
                      <textarea
                        required
                        value={editSummary}
                        onChange={(e) => setEditSummary(e.target.value)}
                        rows={2}
                        className="w-full rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCourseId(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] dark:border-[#243B55] dark:text-[#CBD5E1] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-[#0D9488]">{c.code}</p>
                          <span className="rounded border border-[#CBD5E1] px-1.5 py-0.5 text-[11px] font-bold text-[#0B2545] dark:border-[#243B55] dark:text-[#2DD4BF]">
                            {c.level}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                          {pickText(c.title, lang)}
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                          {pickText(c.summary, lang)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          title="Edit course"
                          onClick={() => startEditCourse(c)}
                          className="text-[#0A5C8A] hover:text-[#0B2545] dark:text-[#2DD4BF] cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          title="Delete course"
                          onClick={async () => {
                            await fetch(`/api/admin/courses/${encodeURIComponent(c.id)}`, {
                              method: 'DELETE',
                              credentials: 'include',
                              headers: authHeaders(),
                            });
                            notify(`Deleted ${c.code}.`);
                            await loadDashboard();
                            onContentUpdated();
                          }}
                          className="text-rose-600 hover:text-rose-800 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'research' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch('/api/admin/research', {
                method: 'POST',
                credentials: 'include',
                headers: authHeaders(),
                body: JSON.stringify({
                  title: resTitle,
                  description: resDesc,
                  deliverable: resDeliverable,
                  level: resLevel,
                }),
              });
              if (res.ok) {
                setResTitle('');
                setResDesc('');
                setResDeliverable('');
                notify(`Research assignment published (${resLevel}).`);
                await loadDashboard();
                onContentUpdated();
              }
            }}
            className="space-y-3 rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              <FilePlus2 className="h-4 w-4 text-[#0D9488]" />
              Publish Research Assignment
            </h2>
            <select
              value={resLevel}
              onChange={(e) => setResLevel(e.target.value as AcademicLevel)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs font-semibold dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            >
              <option value="M1">Master 1 (M1)</option>
              <option value="M2">Master 2 (M2)</option>
              <option value="L3">Licence 3 (L3)</option>
            </select>
            <input
              required
              value={resTitle}
              onChange={(e) => setResTitle(e.target.value)}
              placeholder="Assignment / Thesis topic title"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <textarea
              required
              value={resDesc}
              onChange={(e) => setResDesc(e.target.value)}
              placeholder="Problem statement & scope"
              rows={2}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <input
              value={resDeliverable}
              onChange={(e) => setResDeliverable(e.target.value)}
              placeholder="Expected deliverable (e.g. IEEE paper / prototype)"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Publish Assignment
            </button>
          </form>
          <div className="space-y-2.5 lg:col-span-7">
            {researchList.map((r) => (
              <div
                key={r.id}
                className="flex items-start justify-between rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]"
              >
                <div>
                  <p className="text-xs font-bold text-[#0D9488]">
                    {r.code} · {r.level}
                  </p>
                  <p className="text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                    {pickText(r.title, lang)}
                  </p>
                  <p className="text-xs text-[#64748B]">{pickText(r.description, lang)}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/research/${encodeURIComponent(r.id)}`, {
                      method: 'DELETE',
                      credentials: 'include',
                      headers: authHeaders(),
                    });
                    await loadDashboard();
                    onContentUpdated();
                  }}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'scenarios' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch('/api/admin/scenarios', {
                method: 'POST',
                credentials: 'include',
                headers: authHeaders(),
                body: JSON.stringify({
                  title: scnTitle,
                  context: scnContext,
                  options: [scnCorrectOpt, scnAltOpt],
                  correctIndex: 0,
                }),
              });
              if (res.ok) {
                setScnTitle('');
                setScnContext('');
                setScnCorrectOpt('');
                setScnAltOpt('');
                notify('Scenario published.');
                await loadDashboard();
              }
            }}
            className="space-y-3 rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              <Wrench className="h-4 w-4 text-[#0D9488]" />
              Add Educational Scenario
            </h2>
            <input
              required
              value={scnTitle}
              onChange={(e) => setScnTitle(e.target.value)}
              placeholder="Scenario title"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <textarea
              required
              value={scnContext}
              onChange={(e) => setScnContext(e.target.value)}
              placeholder="Fictional lab situation"
              rows={2}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <input
              required
              value={scnCorrectOpt}
              onChange={(e) => setScnCorrectOpt(e.target.value)}
              placeholder="Correct diagnosis option"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <input
              required
              value={scnAltOpt}
              onChange={(e) => setScnAltOpt(e.target.value)}
              placeholder="Distractor option"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Publish Scenario
            </button>
          </form>
          <div className="space-y-2.5 lg:col-span-7">
            {scenarios.map((s) => (
              <div
                key={s.id}
                className="flex items-start justify-between rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                    {pickText(s.title, lang)}
                  </p>
                  <p className="text-xs text-[#64748B]">{pickText(s.context, lang)}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/scenarios/${encodeURIComponent(s.id)}`, {
                      method: 'DELETE',
                      credentials: 'include',
                      headers: authHeaders(),
                    });
                    await loadDashboard();
                  }}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'documents' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch('/api/admin/documents', {
                method: 'POST',
                credentials: 'include',
                headers: authHeaders(),
                body: JSON.stringify({ title: docTitle, description: docDesc, externalUrl: docUrl }),
              });
              if (res.ok) {
                setDocTitle('');
                setDocDesc('');
                setDocUrl('');
                notify('Library document added.');
                await loadDashboard();
                onContentUpdated();
              } else {
                const err = (await res.json()) as { error?: string };
                notify(err.error || 'Invalid document URL.');
              }
            }}
            className="space-y-3 rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              <FilePlus2 className="h-4 w-4 text-[#0D9488]" />
              Add Library Resource
            </h2>
            <input
              required
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Document title"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <textarea
              required
              value={docDesc}
              onChange={(e) => setDocDesc(e.target.value)}
              placeholder="Short legal summary"
              rows={2}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <input
              value={docUrl}
              onChange={(e) => setDocUrl(e.target.value)}
              placeholder="Optional https:// reference URL"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Add Resource
            </button>
          </form>
          <div className="space-y-2.5 lg:col-span-7">
            {documents.map((d) => (
              <div
                key={d.id}
                className="flex items-start justify-between rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]"
              >
                <div>
                  <p className="text-xs font-bold text-[#0D9488]">{d.code}</p>
                  <p className="text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                    {pickText(d.title, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/documents/${encodeURIComponent(d.id)}`, {
                      method: 'DELETE',
                      credentials: 'include',
                      headers: authHeaders(),
                    });
                    await loadDashboard();
                    onContentUpdated();
                  }}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'certificates' && (
        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            <Award className="h-4 w-4 text-[#0D9488]" />
            Issued Certificates ({certificates.length})
          </h2>
          {certificates.length === 0 ? (
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              No verified certificates issued yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#64748B] dark:border-[#1E334D]">
                    <th className="py-2 text-start">Reference</th>
                    <th className="py-2 text-start">Student</th>
                    <th className="py-2 text-start">Course</th>
                    <th className="py-2 text-start">Score</th>
                    <th className="py-2 text-start">Issued</th>
                    <th className="py-2 text-start">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {certificates.map((cert) => (
                    <tr
                      key={cert.reference}
                      className="border-b border-[#F1F5F9] dark:border-[#162942]"
                    >
                      <td className="py-2.5 font-mono font-bold text-[#0D9488]">
                        {cert.reference}
                      </td>
                      <td className="py-2.5 font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
                        {cert.studentName}
                      </td>
                      <td className="py-2.5 text-[#475569] dark:text-[#CBD5E1]">
                        {pickText(cert.courseTitle, lang)}
                      </td>
                      <td className="py-2.5">
                        {cert.scoreOutOf20 !== null ? `${cert.scoreOutOf20}/20` : '—'}
                      </td>
                      <td className="py-2.5 text-[#64748B]">
                        {new Date(cert.issuedAt).toLocaleDateString()}
                      </td>
                      <td className="py-2.5">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await fetch(
                              `/api/admin/certificates/${encodeURIComponent(cert.reference)}`,
                              {
                                method: 'DELETE',
                                credentials: 'include',
                                headers: authHeaders(),
                              },
                            );
                            if (res.ok) {
                              notify(`Revoked ${cert.reference}.`);
                              await loadDashboard();
                            }
                          }}
                          className="text-rose-600 hover:underline cursor-pointer"
                        >
                          Revoke
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'announcements' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch('/api/admin/announcements', {
                method: 'POST',
                credentials: 'include',
                headers: authHeaders(),
                body: JSON.stringify({ title: annTitle, body: annBody, severity: 'update' }),
              });
              if (res.ok) {
                setAnnTitle('');
                setAnnBody('');
                notify('Announcement published.');
                await loadDashboard();
                onContentUpdated();
              }
            }}
            className="space-y-3 rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31] lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
              <Bell className="h-4 w-4 text-[#0D9488]" />
              Publish Announcement
            </h2>
            <input
              required
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement title"
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <textarea
              required
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
              placeholder="Message shown on homepage"
              rows={2}
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-xs dark:border-[#243B55] dark:bg-[#0B1628] dark:text-[#F1F5F9]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Publish
            </button>
          </form>
          <div className="space-y-2.5 lg:col-span-7">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="flex items-start justify-between rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0B2545] dark:text-[#F8FAFC]">
                    {pickText(a.title, lang)}
                  </p>
                  <p className="text-xs text-[#64748B]">{pickText(a.body, lang)}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await fetch(`/api/admin/announcements/${encodeURIComponent(a.id)}`, {
                      method: 'DELETE',
                      credentials: 'include',
                      headers: authHeaders(),
                    });
                    await loadDashboard();
                    onContentUpdated();
                  }}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
            <Users className="h-4 w-4 text-[#0D9488]" />
            <span>
              Students ({students.filter((s) => s.role !== 'admin').length}) · Registered Accounts ({students.length})
            </span>
          </h2>
          {studentsWarning && (
            <div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-700/50 dark:bg-amber-950/40 dark:text-amber-200">
              {studentsWarning}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#64748B] dark:border-[#1E334D]">
                  <th className="py-2 text-start">Name</th>
                  <th className="py-2 text-start">Email</th>
                  <th className="py-2 text-start">Role</th>
                  <th className="py-2 text-start">Level</th>
                  <th className="py-2 text-start">Lessons</th>
                  <th className="py-2 text-start">Quizzes</th>
                  <th className="py-2 text-start">Exams</th>
                  <th className="py-2 text-start">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((st) => {
                  const isSelfOrAdmin = st.id === student?.id || st.role === 'admin';
                  return (
                    <tr key={st.id} className="border-b border-[#F1F5F9] dark:border-[#162942]">
                      <td className="py-2.5 font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
                        {st.fullName}
                      </td>
                      <td className="py-2.5 text-[#64748B]">{st.email}</td>
                      <td className="py-2.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                            st.role === 'admin'
                              ? 'bg-[#0D9488]/15 text-[#0D9488] dark:text-[#2DD4BF]'
                              : 'bg-slate-100 text-slate-600 dark:bg-[#14263D] dark:text-[#94A3B8]'
                          }`}
                        >
                          {st.role ?? 'student'}
                        </span>
                      </td>
                      <td className="py-2.5 font-bold text-[#0D9488]">{st.academicLevel ?? 'L1'}</td>
                      <td className="py-2.5">{st.completedLessonsCount}</td>
                      <td className="py-2.5">{st.attemptsCount}</td>
                      <td className="py-2.5">{st.examsCount}</td>
                      <td className="py-2.5">
                        {isSelfOrAdmin ? (
                          <span className="text-[11px] text-[#94A3B8]">Protected</span>
                        ) : (
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/students/${encodeURIComponent(st.id)}`, {
                                method: 'DELETE',
                                credentials: 'include',
                                headers: authHeaders(),
                              });
                              await loadDashboard();
                            }}
                            className="text-rose-600 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
