import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Layers,
  Moon,
  RotateCcw,
  Sun,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ADSENSE_CONFIG } from './config/adsense';
import { useAppState } from './hooks/useAppState';
import { ALL_LESSONS, BOOK_PARTS, CHEAT_SHEETS, SUBJECT_LABELS, TOTAL_CHAPTERS } from './data/toc';
import { FULL_LECTURES } from './data/lectures';
import { QUESTION_BANK } from './data/questions';
import { VisualDiagram } from './components/VisualDiagrams';
import { PHHeader, PHFooter } from './components/BrandChrome';
import { ExamLevel, MockAttempt, Question, SubjectId } from './types';

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatClock(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface ShuffledMockItem {
  question: Question;
  options: string[];
  correctChoiceIndex: number;
  originalIndices: number[];
}

interface MockReviewResult {
  attempt: MockAttempt;
  items: (ShuffledMockItem & { pickedIndex?: number })[];
}

export default function App() {
  const {
    state,
    toggleTheme,
    setPreferredLevel,
    toggleLessonRead,
    toggleLessonBookmark,
    toggleQuestionBookmark,
    recordPracticeAnswer,
    recordMockAttempt,
    resetProgress,
  } = useAppState();

  const [path, setPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname || '/' : '/'
  );

  // Lectures UI state
  const [tocLevel, setTocLevel] = useState<ExamLevel>('all');
  const [openParts, setOpenParts] = useState<number[]>([1, 2, 3, 4, 5, 6, 7]);

  // Practice UI state
  const [practiceSubject, setPracticeSubject] = useState<SubjectId | 'all'>('all');
  const [practiceFilter, setPracticeFilter] = useState<'all' | 'missed' | 'bookmarked'>('all');
  const [practiceLevel, setPracticeLevel] = useState<ExamLevel>('all');
  const [practiceCursor, setPracticeCursor] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Mock Exam UI state
  const [mockSize, setMockSize] = useState<12 | 20 | 30>(12);
  const [mockActive, setMockActive] = useState(false);
  const [activeMockNumber, setActiveMockNumber] = useState(state.nextMockNumber);
  const [activeMockLevel, setActiveMockLevel] = useState<'prof' | 'subprof'>(state.preferredLevel);
  const [mockItems, setMockItems] = useState<ShuffledMockItem[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});
  const [mockFlags, setMockFlags] = useState<Record<number, boolean>>({});
  const [mockCursor, setMockCursor] = useState(0);
  const [mockTotalSeconds, setMockTotalSeconds] = useState(0);
  const [mockTimeLeft, setMockTimeLeft] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [lastResult, setLastResult] = useState<MockReviewResult | null>(null);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (to: string) => {
    if (to !== path) {
      window.history.pushState({}, '', to);
      setPath(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!mockActive) return;
    if (mockTimeLeft <= 0) {
      finishMock();
      return;
    }
    const id = window.setTimeout(() => setMockTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [mockActive, mockTimeLeft]);

  const fullLessonCount = Object.keys(FULL_LECTURES).length;
  const practiceTotalAnswered = new Set([...state.answeredCorrect, ...state.missedQuestions]).size;
  const practiceAccuracy = practiceTotalAnswered
    ? Math.round((state.answeredCorrect.length / practiceTotalAnswered) * 100)
    : null;
  const bestMockPercent = state.mockHistory.length
    ? Math.max(...state.mockHistory.map((m) => m.percent))
    : null;

  const practicePool = useMemo(() => {
    return QUESTION_BANK.filter((q) => {
      if (practiceSubject !== 'all' && q.subject !== practiceSubject) return false;
      if (practiceLevel === 'prof' && q.level === 'subprof') return false;
      if (practiceLevel === 'subprof' && q.level === 'prof') return false;
      if (practiceFilter === 'missed' && !state.missedQuestions.includes(q.id)) return false;
      if (practiceFilter === 'bookmarked' && !state.bookmarkedQuestions.includes(q.id)) return false;
      return true;
    });
  }, [practiceSubject, practiceLevel, practiceFilter, state.missedQuestions, state.bookmarkedQuestions]);

  const activeQuestion = practicePool.length ? practicePool[practiceCursor % practicePool.length] : null;

  const jumpToPractice = (subject: SubjectId | 'all') => {
    setPracticeSubject(subject);
    setPracticeFilter('all');
    setPracticeLevel('all');
    setPracticeCursor(0);
    setSelectedChoice(null);
    setRevealed(false);
    navigate('/practice');
  };

  const startMock = (mockNum: number, level: 'prof' | 'subprof', size: 12 | 20 | 30 = mockSize) => {
    const eligible = QUESTION_BANK.filter((q) => q.level === 'both' || q.level === level);
    const unseen = shuffle(eligible.filter((q) => !state.seenMockQuestions.includes(q.id)));
    const seen = shuffle(eligible.filter((q) => state.seenMockQuestions.includes(q.id)));
    const targetCount = Math.min(size, eligible.length);
    const selected = [...unseen, ...seen].slice(0, targetCount);

    const prepared: ShuffledMockItem[] = selected.map((question) => {
      const order = shuffle([0, 1, 2, 3]);
      return {
        question,
        options: order.map((idx) => question.choices[idx]),
        correctChoiceIndex: order.indexOf(question.correctIndex),
        originalIndices: order,
      };
    });

    // Proportional CSC pacing (Prof: 190m/170 items · Sub-Prof: 160m/165 items)
    const secsPerItem = level === 'prof' ? Math.round((190 * 60) / 170) : Math.round((160 * 60) / 165);
    const totalSecs = prepared.length * secsPerItem;

    setActiveMockNumber(mockNum);
    setActiveMockLevel(level);
    setMockItems(prepared);
    setMockAnswers({});
    setMockFlags({});
    setMockCursor(0);
    setMockTotalSeconds(totalSecs);
    setMockTimeLeft(totalSecs);
    setConfirmSubmit(false);
    setLastResult(null);
    setMockActive(true);
    navigate('/mock');
  };

  const finishMock = () => {
    if (!mockItems.length) return;
    let score = 0;
    const missedIds: string[] = [];
    const correctIds: string[] = [];
    const usedIds: string[] = [];
    const subjectBreakdown: Record<string, { correct: number; total: number }> = {};

    const reviewed = mockItems.map((it, idx) => {
      const pickedIndex = mockAnswers[idx];
      const isRight = pickedIndex === it.correctChoiceIndex;
      const sub = it.question.subject;
      if (!subjectBreakdown[sub]) subjectBreakdown[sub] = { correct: 0, total: 0 };
      subjectBreakdown[sub].total += 1;
      usedIds.push(it.question.id);

      if (isRight) {
        score += 1;
        subjectBreakdown[sub].correct += 1;
        correctIds.push(it.question.id);
      } else {
        missedIds.push(it.question.id);
      }
      return { ...it, pickedIndex };
    });

    const total = mockItems.length;
    const percent = Math.round((score / total) * 10000) / 100;
    const passed = percent >= 80;
    const timeUsedSeconds = Math.max(0, mockTotalSeconds - mockTimeLeft);

    const attempt: MockAttempt = {
      id: `mock-${Date.now()}`,
      mockNumber: activeMockNumber,
      level: activeMockLevel,
      score,
      total,
      percent,
      passed,
      timeUsedSeconds,
      completedAt: new Date().toLocaleDateString(),
      subjectBreakdown,
    };

    setMockActive(false);
    setConfirmSubmit(false);
    setLastResult({ attempt, items: reviewed });
    recordMockAttempt(attempt, usedIds, missedIds, correctIds);
    navigate('/mock/result');
  };

  const togglePart = (partNum: number) => {
    setOpenParts((prev) =>
      prev.includes(partNum) ? prev.filter((n) => n !== partNum) : [...prev, partNum]
    );
  };

  const activeLessonId = path.startsWith('/lectures/') ? path.replace('/lectures/', '') : null;
  const activeLessonMeta = activeLessonId ? ALL_LESSONS.find((l) => l.id === activeLessonId) : null;
  const activeFullLecture = activeLessonId ? FULL_LECTURES[activeLessonId] : null;
  const activeLessonPos = activeLessonId ? ALL_LESSONS.findIndex((l) => l.id === activeLessonId) : -1;
  const prevLesson = activeLessonPos > 0 ? ALL_LESSONS[activeLessonPos - 1] : null;
  const nextLesson =
    activeLessonPos >= 0 && activeLessonPos < ALL_LESSONS.length - 1
      ? ALL_LESSONS[activeLessonPos + 1]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
      <PHHeader
        path={path}
        nextMockNumber={state.nextMockNumber}
        dark={state.theme === 'dark'}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onStartMock={() => startMock(state.nextMockNumber, state.preferredLevel, mockSize)}
      />

      <main className="flex-1 max-w-[960px] w-full mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {/* ======================== HOME ======================== */}
        {path === '/' && (
          <div className="space-y-6">
            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Philippine Civil Service Exam · Prof &amp; Sub-Prof
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                  Understand every CSC concept in plain English — no shortcuts.
                </h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Three separate sections in one clean PH Exam Result reviewer: an 83-lesson textbook with visual diagrams, untimed practice Q&amp;A with step-by-step Answer Keys, and 15 randomized timed mock exams targeting 80.00%.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/lectures')}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold transition-colors"
                  >
                    Open Reviewer Book <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/mock')}
                    className="px-5 py-3 min-h-[44px] rounded-full border-2 border-[#091936] dark:border-[#a6e5ff] text-[#091936] dark:text-[#a6e5ff] text-sm font-bold hover:bg-[#091936] hover:text-white transition-colors"
                  >
                    Start Timed Mock #{state.nextMockNumber}
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-full border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {state.theme === 'dark' ? 'Light' : 'Dark'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 space-y-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                  <h2 className="font-display text-xl font-bold">Road to 80.00%</h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {state.streakDays} day streak
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums">
                      {state.readLessons.length}/{ALL_LESSONS.length}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Lessons read</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums">
                      {practiceAccuracy !== null ? `${practiceAccuracy}%` : '—'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Practice accuracy</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums">
                      {bestMockPercent !== null ? `${bestMockPercent}%` : '—'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Best mock score</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums">
                      {state.missedQuestions.length}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Items to review</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                  {fullLessonCount} full visual lessons · {QUESTION_BANK.length} detailed explanations · Saved locally on this device.
                </p>
              </div>
            </section>

            <section className="grid md:grid-cols-3 gap-4">
              <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">01 · Reviewer Book</p>
                  <h2 className="font-display text-2xl font-bold">Visual Lectures</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    7 study parts, {TOTAL_CHAPTERS} chapters, {ALL_LESSONS.length} lessons, plus 6 quick-review Cheat Sheets with interactive diagrams.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm font-bold">
                  <button type="button" onClick={() => navigate('/lectures')} className="text-blue-700 dark:text-blue-400 hover:underline">
                    Browse TOC →
                  </button>
                  <button type="button" onClick={() => navigate('/cheat-sheets')} className="text-slate-700 dark:text-slate-300 hover:underline">
                    Cheat Sheets
                  </button>
                </div>
              </div>

              <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">02 · Practice Exam</p>
                  <h2 className="font-display text-2xl font-bold">Q&amp;A + Answer Keys</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Untimed CSE-standard drills across all 6 subjects with full plain-English explanations, diagrams, trap breakdowns, and memory rules.
                  </p>
                </div>
                <button type="button" onClick={() => jumpToPractice('all')} className="text-left text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline">
                  Start Practice →
                </button>
              </div>

              <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">03 · Timed Simulator</p>
                  <h2 className="font-display text-2xl font-bold">15 Mock CSC Exams</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Shuffles questions &amp; A/B/C/D order with CSC pacing (3h 10m / 2h 40m) and automatically advances after finishing each mock.
                  </p>
                </div>
                <button type="button" onClick={() => navigate('/mock')} className="text-left text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline">
                  Open Mock #{state.nextMockNumber} →
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ======================== LECTURES TOC ======================== */}
        {path === '/lectures' && (
          <div className="space-y-5">
            <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Reviewer Book · 7 Parts · {TOTAL_CHAPTERS} Chapters · {ALL_LESSONS.length} Lessons
                </p>
                <h1 className="font-display text-3xl font-extrabold mt-1">Table of Contents</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {fullLessonCount} full visual lessons ready now — remaining lessons show study outlines linked to Practice Q&amp;A.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/cheat-sheets')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-blue-700"
                >
                  <Layers className="w-4 h-4" /> 6 Cheat Sheets
                </button>
                <div className="inline-flex rounded-full border border-slate-300 dark:border-slate-700 overflow-hidden text-xs font-bold">
                  {(['all', 'prof', 'subprof'] as const).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setTocLevel(lv)}
                      className={`px-3 py-2 min-h-[40px] transition-colors ${
                        tocLevel === lv ? 'bg-blue-700 text-white' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {lv === 'all' ? 'All' : lv === 'prof' ? 'Prof' : 'Sub-Prof'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {BOOK_PARTS.map((part) => {
                const visibleChapters = part.chapters.filter((ch) => {
                  if (tocLevel === 'prof' && ch.level === 'subprof') return false;
                  if (tocLevel === 'subprof' && ch.level === 'prof') return false;
                  return true;
                });
                if (!visibleChapters.length) return null;
                const isOpen = openParts.includes(part.number);

                return (
                  <section key={part.number} className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePart(part.number)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <div>
                        <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                          Part {part.number} · {part.subtitle} · {part.levelLabel}
                        </p>
                        <h2 className="font-display text-xl font-bold mt-0.5">{part.title}</h2>
                      </div>
                      <ChevronDown className={`w-5 h-5 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
                        {visibleChapters.map((chapter) => (
                          <div key={chapter.number} className="px-5 py-4 space-y-2">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                              Chapter {chapter.number}: {chapter.title}
                            </h3>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                              {chapter.lessons.map((lesson) => {
                                const isDone = state.readLessons.includes(lesson.id);
                                const isSaved = state.bookmarkedLessons.includes(lesson.id);
                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    onClick={() => navigate(`/lectures/${lesson.id}`)}
                                    className="w-full py-2.5 text-left flex items-center justify-between gap-3 hover:text-blue-700 dark:hover:text-blue-400"
                                  >
                                    <div className="min-w-0">
                                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                        <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">{lesson.code}</span>
                                        {lesson.title}
                                      </p>
                                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        {lesson.readMinutes} min read · {lesson.isFullLesson ? 'Full visual lesson' : 'Study outline'}
                                        {isSaved ? ' · Saved' : ''}
                                      </p>
                                    </div>
                                    {isDone ? (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                    ) : (
                                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {/* ======================== SINGLE LECTURE ======================== */}
        {activeLessonId && activeLessonMeta && (
          <article className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('/lectures')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-700 min-h-[40px]"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Table of Contents
              </button>
              <button
                type="button"
                onClick={() => toggleLessonBookmark(activeLessonMeta.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    state.bookmarkedLessons.includes(activeLessonMeta.id) ? 'fill-blue-700 text-blue-700 dark:fill-blue-400 dark:text-blue-400' : ''
                  }`}
                />
                {state.bookmarkedLessons.includes(activeLessonMeta.id) ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            {activeFullLecture ? (
              <>
                <header className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-sm space-y-2.5">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                    Lesson {activeFullLecture.code} · {activeFullLecture.subjectLabel} ·{' '}
                    {activeFullLecture.level === 'both'
                      ? 'Prof & Sub-Prof'
                      : activeFullLecture.level === 'prof'
                      ? 'Professional Only'
                      : 'Sub-Professional Only'}{' '}
                    · {activeFullLecture.readMinutes} min read
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                    {activeFullLecture.title}
                  </h1>
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeFullLecture.preview}
                  </p>
                </header>

                {activeFullLecture.sections.map((section, idx) => {
                  const toneBox =
                    section.tone === 'tip'
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900'
                      : section.tone === 'trap'
                      ? 'bg-rose-50/80 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900'
                      : section.tone === 'check'
                      ? 'bg-amber-50/80 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800';

                  return (
                    <section key={idx} className={`rounded-[22px] border p-5 sm:p-6 shadow-sm space-y-4 ${toneBox}`}>
                      <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                          {section.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {section.diagram && (
                        <div className="space-y-1.5">
                          {section.diagramLabel && (
                            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                              {section.diagramLabel}
                            </p>
                          )}
                          <pre className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                            {section.diagram}
                          </pre>
                        </div>
                      )}
                      {section.interactiveDiagram && <VisualDiagram kind={section.interactiveDiagram} />}
                    </section>
                  );
                })}

                <section className="rounded-[22px] border border-blue-200 dark:border-blue-900 bg-blue-50/90 dark:bg-blue-950/35 p-5 sm:p-6 space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300">
                    {activeFullLecture.cheatBox.title}
                  </p>
                  <ul className="space-y-1.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                    {activeFullLecture.cheatBox.lines.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </section>
              </>
            ) : (
              <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-4">
                <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                  Lesson {activeLessonMeta.code} · {SUBJECT_LABELS[activeLessonMeta.subject] || 'Reviewer'} · Study Outline
                </p>
                <h1 className="font-display text-3xl font-extrabold">{activeLessonMeta.title}</h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  This lesson is part of your locked 83-lesson roadmap. Jump straight into the matching Practice Exam Q&amp;A or quick-review Cheat Sheets while the full write-up is being added.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => jumpToPractice(activeLessonMeta.subject === 'general' ? 'all' : activeLessonMeta.subject)}
                    className="px-5 py-2.5 min-h-[44px] rounded-full bg-blue-700 text-white text-sm font-bold hover:bg-blue-800"
                  >
                    Practice {SUBJECT_LABELS[activeLessonMeta.subject] || 'Questions'} →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/cheat-sheets')}
                    className="px-5 py-2.5 min-h-[44px] rounded-full border-2 border-[#091936] dark:border-[#a6e5ff] text-sm font-bold"
                  >
                    View Cheat Sheets
                  </button>
                </div>
              </section>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleLessonRead(activeLessonMeta.id)}
                  className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-bold transition-colors ${
                    state.readLessons.includes(activeLessonMeta.id)
                      ? 'bg-emerald-700 text-white'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  {state.readLessons.includes(activeLessonMeta.id) ? 'Completed ✓' : 'Mark Lesson as Read'}
                </button>
                {activeFullLecture?.practiceSubject && (
                  <button
                    type="button"
                    onClick={() => jumpToPractice(activeFullLecture.practiceSubject!)}
                    className="px-5 py-2.5 min-h-[44px] rounded-full border-2 border-[#091936] dark:border-[#a6e5ff] text-sm font-bold"
                  >
                    Practice This Topic →
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                {prevLesson && (
                  <button
                    type="button"
                    onClick={() => navigate(`/lectures/${prevLesson.id}`)}
                    className="px-4 py-2 min-h-[42px] rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                  >
                    ← {prevLesson.code}
                  </button>
                )}
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => navigate(`/lectures/${nextLesson.id}`)}
                    className="px-4 py-2 min-h-[42px] rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
                  >
                    {nextLesson.code} →
                  </button>
                )}
              </div>
            </div>
          </article>
        )}

        {/* ======================== CHEAT SHEETS ======================== */}
        {path === '/cheat-sheets' && (
          <div className="space-y-5">
            <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Appendix · Quick-Review Vault
                </p>
                <h1 className="font-display text-3xl font-extrabold mt-1">6 Visual Cheat Sheets</h1>
              </div>
              <button
                type="button"
                onClick={() => navigate('/lectures')}
                className="text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline"
              >
                ← Back to Lectures
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {CHEAT_SHEETS.map((sheet) => (
                <section key={sheet.id} className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
                  <div>
                    <p className="font-mono text-xs text-slate-500">{sheet.subtitle}</p>
                    <h2 className="font-display text-xl font-bold mt-1">{sheet.title}</h2>
                  </div>
                  {sheet.groups.map((grp, gIdx) => (
                    <div key={gIdx} className="space-y-1.5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        {grp.heading}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {grp.items.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              ))}
            </div>
          </div>
        )}

        {/* ======================== PRACTICE EXAM ======================== */}
        {path.startsWith('/practice') && (
          <div className="space-y-5">
            <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Practice Exam · Untimed Q&amp;A + Full Answer Keys
                </p>
                <h1 className="font-display text-3xl font-extrabold mt-1">Practice Drills</h1>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['all', 'numerical', 'english', 'filipino', 'analytical', 'clerical', 'geninfo'] as const).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setPracticeSubject(sub);
                      setPracticeCursor(0);
                      setSelectedChoice(null);
                      setRevealed(false);
                    }}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full border text-xs font-bold transition-colors ${
                      practiceSubject === sub
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-blue-700'
                    }`}
                  >
                    {sub === 'all' ? 'All Subjects' : SUBJECT_LABELS[sub]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'missed', 'bookmarked'] as const).map((flt) => (
                  <button
                    key={flt}
                    type="button"
                    onClick={() => {
                      setPracticeFilter(flt);
                      setPracticeCursor(0);
                      setSelectedChoice(null);
                      setRevealed(false);
                    }}
                    className={`px-3 py-1.5 min-h-[36px] rounded-full border text-xs font-bold ${
                      practiceFilter === flt
                        ? 'bg-[#091936] text-white border-[#091936] dark:bg-[#a6e5ff] dark:text-[#091936]'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {flt === 'all'
                      ? 'All Items'
                      : flt === 'missed'
                      ? `Missed (${state.missedQuestions.length})`
                      : `Bookmarked (${state.bookmarkedQuestions.length})`}
                  </button>
                ))}
                {(['all', 'prof', 'subprof'] as const).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => {
                      setPracticeLevel(lv);
                      setPracticeCursor(0);
                      setSelectedChoice(null);
                      setRevealed(false);
                    }}
                    className={`px-3 py-1.5 min-h-[36px] rounded-full border text-xs font-bold ${
                      practiceLevel === lv
                        ? 'bg-[#091936] text-white border-[#091936] dark:bg-[#a6e5ff] dark:text-[#091936]'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {lv === 'all' ? 'All Levels' : lv === 'prof' ? 'Prof' : 'Sub-Prof'}
                  </button>
                ))}
              </div>
            </div>

            {!activeQuestion ? (
              <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-400">No questions match this filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setPracticeSubject('all');
                    setPracticeFilter('all');
                    setPracticeLevel('all');
                  }}
                  className="px-5 py-2.5 rounded-full bg-blue-700 text-white text-sm font-bold"
                >
                  Show All {QUESTION_BANK.length} Questions
                </button>
              </section>
            ) : (
              <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                  <span>{SUBJECT_LABELS[activeQuestion.subject]} · {activeQuestion.topic}</span>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums">
                      Item {(practiceCursor % practicePool.length) + 1}/{practicePool.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleQuestionBookmark(activeQuestion.id)}
                      aria-label="Bookmark question"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${
                          state.bookmarkedQuestions.includes(activeQuestion.id)
                            ? 'fill-blue-700 text-blue-700 dark:fill-blue-400 dark:text-blue-400'
                            : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <p className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line">
                  {activeQuestion.prompt}
                </p>

                <div className="space-y-2.5">
                  {activeQuestion.choices.map((choice, idx) => {
                    const picked = selectedChoice === idx;
                    const isRight = idx === activeQuestion.correctIndex;
                    let cls = 'border-slate-200 dark:border-slate-700 hover:border-blue-700';
                    if (revealed) {
                      if (isRight) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40';
                      else if (picked) cls = 'border-rose-600 bg-rose-50 dark:bg-rose-950/40';
                    } else if (picked) {
                      cls = 'border-blue-700 bg-blue-50 dark:bg-blue-950/40';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={revealed}
                        onClick={() => setSelectedChoice(idx)}
                        className={`w-full text-left p-3.5 min-h-[48px] rounded-xl border flex items-start gap-3 transition-colors ${cls}`}
                      >
                        <span className="font-mono font-bold text-sm shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="text-sm sm:text-base">{choice}</span>
                      </button>
                    );
                  })}
                </div>

                {!revealed ? (
                  <button
                    type="button"
                    disabled={selectedChoice === null}
                    onClick={() => {
                      if (selectedChoice === null) return;
                      recordPracticeAnswer(activeQuestion.id, selectedChoice === activeQuestion.correctIndex);
                      setRevealed(true);
                    }}
                    className="px-5 py-3 min-h-[44px] rounded-full bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white text-sm font-bold"
                  >
                    Submit &amp; Reveal Full Explanation
                  </button>
                ) : (
                  <div className="space-y-5 border-t border-slate-200 dark:border-slate-800 pt-5">
                    <div className="flex items-center gap-2 font-bold text-base">
                      {selectedChoice === activeQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span className="text-emerald-700 dark:text-emerald-400">
                            Correct — Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          <span className="text-rose-700 dark:text-rose-400">
                            Not quite — Correct Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.
                          </span>
                        </>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-bold">{activeQuestion.explanationTitle}</h2>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {activeQuestion.plainIntro}
                      </p>
                    </div>

                    {activeQuestion.visualDiagram && (
                      <div className="space-y-1.5">
                        <pre className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
                          {activeQuestion.visualDiagram}
                        </pre>
                        {activeQuestion.diagramCaption && (
                          <p className="text-xs text-slate-500">{activeQuestion.diagramCaption}</p>
                        )}
                      </div>
                    )}

                    <div className="space-y-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Step-by-Step Solution</p>
                      {activeQuestion.steps.map((step, i) => (
                        <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-1">
                          <p className="text-sm font-bold">{step.label}</p>
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{step.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1.5 text-sm">
                      <p className="font-mono text-xs uppercase tracking-wider text-rose-700 dark:text-rose-400">
                        Why Every Other Choice Is a Trap
                      </p>
                      {activeQuestion.wrongChoices.map((wc, i) => (
                        <p key={i} className="text-slate-700 dark:text-slate-300">
                          <strong className="font-mono">Choice {String.fromCharCode(65 + wc.choiceIndex)}:</strong> {wc.reason}
                        </p>
                      ))}
                    </div>

                    <div className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50/90 dark:bg-blue-950/35 p-4 text-sm">
                      <span className="font-mono text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300 block mb-1">
                        1-Line Memory Rule
                      </span>
                      <strong>{activeQuestion.memoryRule}</strong>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPracticeCursor((c) => (c - 1 + practicePool.length) % practicePool.length);
                            setSelectedChoice(null);
                            setRevealed(false);
                          }}
                          className="px-4 py-2.5 min-h-[44px] rounded-full border border-slate-300 dark:border-slate-700 text-sm font-bold"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPracticeCursor((c) => (c + 1) % practicePool.length);
                            setSelectedChoice(null);
                            setRevealed(false);
                          }}
                          className="px-5 py-2.5 min-h-[44px] rounded-full bg-blue-700 text-white text-sm font-bold"
                        >
                          Next Question →
                        </button>
                      </div>
                      {activeQuestion.relatedLessonId && (
                        <button
                          type="button"
                          onClick={() => navigate(`/lectures/${activeQuestion.relatedLessonId}`)}
                          className="text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline"
                        >
                          Read Lesson {activeQuestion.relatedLessonId} →
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* ======================== MOCK SETUP ======================== */}
        {path === '/mock' && !mockActive && (
          <div className="space-y-5">
            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Mock CSC Exam Simulator · 15 Randomized Slots
                </p>
                <h1 className="font-display text-3xl font-extrabold mt-1">Timed Mock Exams</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Shuffles questions and A/B/C/D choices, matches CSC pacing, and auto-advances from Mock #1 to #15.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Exam Level</p>
                  <div className="flex gap-2">
                    {(['prof', 'subprof'] as const).map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => setPreferredLevel(lv)}
                        className={`flex-1 px-3 py-2.5 min-h-[44px] rounded-full border text-xs sm:text-sm font-bold ${
                          state.preferredLevel === lv
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {lv === 'prof' ? 'Professional' : 'Sub-Professional'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Session Length</p>
                  <div className="flex gap-2">
                    {([12, 20, 30] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setMockSize(sz)}
                        className={`flex-1 px-3 py-2.5 min-h-[44px] rounded-full border text-xs sm:text-sm font-bold tabular-nums ${
                          mockSize === sz
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {sz} items
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 pt-1">
                {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
                  const doneAttempt = state.mockHistory.find((h) => h.mockNumber === num);
                  const isNext = num === state.nextMockNumber;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => startMock(num, state.preferredLevel, mockSize)}
                      className={`p-3 min-h-[60px] rounded-xl border text-center transition-colors ${
                        isNext
                          ? 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-blue-700'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold tabular-nums">Mock #{num}</div>
                      <div className={`text-[11px] mt-0.5 tabular-nums ${isNext ? 'text-[#a6e5ff]' : 'text-slate-500'}`}>
                        {doneAttempt ? `${doneAttempt.percent}%` : isNext ? 'Start next' : 'Ready'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {state.mockHistory.length > 0 && (
              <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
                <h2 className="font-display text-xl font-bold">Recent Mock Attempts</h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {state.mockHistory.slice(0, 8).map((attempt) => (
                    <div key={attempt.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span>Mock #{attempt.mockNumber} · {attempt.level === 'prof' ? 'Prof' : 'Sub-Prof'} · {attempt.completedAt}</span>
                      <span className={`font-mono font-bold tabular-nums ${attempt.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                        {attempt.score}/{attempt.total} ({attempt.percent}%) · {attempt.passed ? 'PASS' : 'REVIEW'}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ======================== ACTIVE TIMED MOCK ======================== */}
        {path === '/mock' && mockActive && mockItems[mockCursor] && (
          <div className="space-y-4">
            <div className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold">
                Mock #{activeMockNumber} · {activeMockLevel === 'prof' ? 'Prof' : 'Sub-Prof'} · Item {mockCursor + 1}/{mockItems.length}
              </div>
              <div className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tabular-nums ${mockTimeLeft < 60 ? 'text-rose-700' : 'text-blue-700 dark:text-blue-400'}`}>
                <Clock className="w-4 h-4" /> {formatClock(mockTimeLeft)}
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="px-4 py-2 min-h-[40px] rounded-full bg-emerald-700 text-white text-xs font-bold"
              >
                Submit Exam
              </button>
            </div>

            {confirmSubmit && (
              <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-amber-950 dark:text-amber-100">
                  Answered <strong>{Object.keys(mockAnswers).length}</strong> of <strong>{mockItems.length}</strong>. Submit now?
                </p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setConfirmSubmit(false)} className="px-3.5 py-1.5 rounded-full border border-amber-400 text-xs font-bold">
                    Keep Working
                  </button>
                  <button type="button" onClick={finishMock} className="px-4 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold">
                    Yes, Submit
                  </button>
                </div>
              </div>
            )}

            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-5">
              <p className="font-mono text-xs text-slate-500">
                {SUBJECT_LABELS[mockItems[mockCursor].question.subject]} · {mockItems[mockCursor].question.topic}
              </p>
              <p className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line">
                {mockItems[mockCursor].question.prompt}
              </p>
              <div className="space-y-2.5">
                {mockItems[mockCursor].options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMockAnswers((prev) => ({ ...prev, [mockCursor]: idx }))}
                    className={`w-full text-left p-3.5 min-h-[48px] rounded-xl border flex items-start gap-3 transition-colors ${
                      mockAnswers[mockCursor] === idx
                        ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-700'
                    }`}
                  >
                    <span className="font-mono font-bold text-sm mt-0.5">{String.fromCharCode(65 + idx)}.</span>
                    <span className="text-sm sm:text-base">{opt}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setMockFlags((prev) => ({ ...prev, [mockCursor]: !prev[mockCursor] }))}
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-amber-700 dark:text-amber-400"
                >
                  <Flag className="w-4 h-4" /> {mockFlags[mockCursor] ? 'Remove Flag' : 'Flag for Review'}
                </button>
                <div className="flex gap-2">
                  <button type="button" disabled={mockCursor === 0} onClick={() => setMockCursor((c) => c - 1)} className="px-4 py-2.5 min-h-[44px] rounded-full border border-slate-300 dark:border-slate-700 text-sm font-bold disabled:opacity-40">
                    ← Prev
                  </button>
                  <button type="button" disabled={mockCursor === mockItems.length - 1} onClick={() => setMockCursor((c) => c + 1)} className="px-5 py-2.5 min-h-[44px] rounded-full bg-blue-700 text-white text-sm font-bold disabled:opacity-40">
                    Next →
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-2.5">
              <p className="font-mono text-xs text-slate-500">Answer Sheet Grid (Dark = Answered · Amber = Flagged)</p>
              <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2">
                {mockItems.map((_, idx) => {
                  const answered = mockAnswers[idx] !== undefined;
                  const flagged = !!mockFlags[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMockCursor(idx)}
                      className={`h-10 rounded-lg border font-mono text-xs font-bold tabular-nums ${
                        idx === mockCursor ? 'ring-2 ring-blue-700 ring-offset-1' : ''
                      } ${
                        flagged
                          ? 'bg-amber-100 border-amber-500 text-amber-950'
                          : answered
                          ? 'bg-blue-700 border-blue-700 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ======================== MOCK RESULT ======================== */}
        {path === '/mock/result' && lastResult && (
          <div className="space-y-5">
            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm text-center space-y-3">
              <Trophy className={`w-10 h-10 mx-auto ${lastResult.attempt.passed ? 'text-emerald-600' : 'text-amber-600'}`} />
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Mock #{lastResult.attempt.mockNumber} · {lastResult.attempt.level === 'prof' ? 'Professional' : 'Sub-Professional'} · {formatClock(lastResult.attempt.timeUsedSeconds)}
              </p>
              <h1 className="font-display text-5xl font-extrabold tabular-nums">{lastResult.attempt.percent}%</h1>
              <p className="text-sm sm:text-base font-bold">
                {lastResult.attempt.score}/{lastResult.attempt.total} correct ·{' '}
                <span className={lastResult.attempt.passed ? 'text-emerald-700' : 'text-rose-700'}>
                  {lastResult.attempt.passed ? 'PASSED (80.00% Met)' : 'Below 80.00% — Review Below'}
                </span>
              </p>
              <button
                type="button"
                onClick={() => startMock(state.nextMockNumber, state.preferredLevel, mockSize)}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-blue-700 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" /> Take Next Randomized Mock (#{state.nextMockNumber})
              </button>
            </section>

            <section className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
              <h2 className="font-display text-xl font-bold">Breakdown by Subject</h2>
              {Object.entries(lastResult.attempt.subjectBreakdown).map(([sub, data]) => {
                const pct = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={sub} className="space-y-1">
                    <div className="flex justify-between text-xs sm:text-sm font-semibold">
                      <span>{SUBJECT_LABELS[sub] || sub}</span>
                      <span className="font-mono tabular-nums">{data.correct}/{data.total} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className={`h-full ${pct >= 80 ? 'bg-emerald-600' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-600'}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold px-1">Full Visual Answer Key</h2>
              {lastResult.items.map((it, idx) => {
                const ok = it.pickedIndex === it.correctChoiceIndex;
                return (
                  <article key={idx} className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
                    <div className="flex flex-wrap justify-between gap-2 text-xs font-mono font-bold">
                      <span>Item {idx + 1} · {SUBJECT_LABELS[it.question.subject]}</span>
                      <span className={ok ? 'text-emerald-700' : 'text-rose-700'}>
                        {ok ? 'CORRECT' : 'MISSED'} · Answer: {String.fromCharCode(65 + it.correctChoiceIndex)}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold whitespace-pre-line">{it.question.prompt}</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{it.question.plainIntro}</p>
                    {it.question.visualDiagram && (
                      <pre className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-3.5 overflow-x-auto font-mono text-xs leading-relaxed">
                        {it.question.visualDiagram}
                      </pre>
                    )}
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {it.question.steps.map((s, sIdx) => (
                        <li key={sIdx}><strong>{s.label}:</strong> {s.detail}</li>
                      ))}
                    </ol>
                    <p className="text-xs font-bold text-blue-700 dark:text-blue-400">Memory rule: {it.question.memoryRule}</p>
                  </article>
                );
              })}
            </section>
          </div>
        )}

        {/* ======================== LEGAL / INFO ======================== */}
        {['/about', '/privacy', '/terms', '/disclaimer'].includes(path) && (
          <article className="rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-4">
            {path === '/about' && (
              <>
                <h1 className="font-display text-3xl font-extrabold">About CSC Visual Reviewer</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Part of the PH Exam Result family of independent study resources. Built to explain Philippine Civil Service Exam (CSE-PPT Professional &amp; Sub-Professional) lessons in simple, plain English with visual diagrams, step-by-step practice Answer Keys, and 15 randomized timed mock exams.
                </p>
              </>
            )}
            {path === '/privacy' && (
              <>
                <h1 className="font-display text-3xl font-extrabold">Privacy Policy</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Your lesson progress, bookmarks, streaks, and mock scores stay locally in your own browser via localStorage. When advertising is enabled (Google AdSense / Offerwall), third-party vendors including Google may use cookies to serve ads. We respect the Philippine Data Privacy Act of 2012 (R.A. 10173).
                </p>
                <button
                  type="button"
                  onClick={resetProgress}
                  className="px-4 py-2 rounded-full border border-rose-300 text-xs font-bold text-rose-700"
                >
                  Clear Local Study Data on This Device
                </button>
              </>
            )}
            {path === '/terms' && (
              <>
                <h1 className="font-display text-3xl font-extrabold">Terms of Use</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  All lectures, diagrams, Cheat Sheets, and practice questions are provided for personal, non-commercial study use. Practice and mock scores are guides only and do not guarantee passing any official Civil Service exam.
                </p>
              </>
            )}
            {path === '/disclaimer' && (
              <>
                <h1 className="font-display text-3xl font-extrabold">Disclaimer</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Independent educational resource — NOT affiliated with, endorsed by, or connected to the Civil Service Commission (CSC), PRC, or any Philippine government agency. Always verify official rules and schedules at csc.gov.ph.
                </p>
              </>
            )}
            <p className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800">
              AdSense mode: {ADSENSE_CONFIG.enabled ? 'Active' : 'Pre-approval preview'}
            </p>
          </article>
        )}
      </main>

      <PHFooter onNavigate={navigate} />
    </div>
  );
}
