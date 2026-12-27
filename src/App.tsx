import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  Flag,
  Home,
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

  const [path, setPath] = useState<string>(() => (typeof window !== 'undefined' ? window.location.pathname || '/' : '/'));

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

  // Timer countdown
  useEffect(() => {
    if (!mockActive) return;
    if (mockTimeLeft <= 0) {
      finishMock();
      return;
    }
    const id = window.setTimeout(() => setMockTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [mockActive, mockTimeLeft]);

  // Derived stats
  const fullLessonCount = Object.keys(FULL_LECTURES).length;
  const practiceTotalAnswered = new Set([...state.answeredCorrect, ...state.missedQuestions]).size;
  const practiceAccuracy = practiceTotalAnswered
    ? Math.round((state.answeredCorrect.length / practiceTotalAnswered) * 100)
    : null;
  const bestMockPercent = state.mockHistory.length
    ? Math.max(...state.mockHistory.map((m) => m.percent))
    : null;

  // Filtered Practice pool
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

    // Proportional CSC exam pacing (Prof: 190 mins / 170 items · Sub-Prof: 160 mins / 165 items)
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

  // Active lesson resolution
  const activeLessonId = path.startsWith('/lectures/') ? path.replace('/lectures/', '') : null;
  const activeLessonMeta = activeLessonId ? ALL_LESSONS.find((l) => l.id === activeLessonId) : null;
  const activeFullLecture = activeLessonId ? FULL_LECTURES[activeLessonId] : null;
  const activeLessonPos = activeLessonId ? ALL_LESSONS.findIndex((l) => l.id === activeLessonId) : -1;
  const prevLesson = activeLessonPos > 0 ? ALL_LESSONS[activeLessonPos - 1] : null;
  const nextLesson = activeLessonPos >= 0 && activeLessonPos < ALL_LESSONS.length - 1 ? ALL_LESSONS[activeLessonPos + 1] : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Strict 3-Zone Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap"
          >
            CSC Visual Reviewer
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium whitespace-nowrap" aria-label="Primary navigation">
            <button type="button" onClick={() => navigate('/')} className={path === '/' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'}>
              Home
            </button>
            <button type="button" onClick={() => navigate('/lectures')} className={path.startsWith('/lectures') || path === '/cheat-sheets' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'}>
              Lectures
            </button>
            <button type="button" onClick={() => navigate('/practice')} className={path.startsWith('/practice') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'}>
              Practice
            </button>
            <button type="button" onClick={() => navigate('/mock')} className={path.startsWith('/mock') ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400'}>
              Mock Exam
            </button>
          </nav>

          <button
            type="button"
            onClick={() => startMock(state.nextMockNumber, state.preferredLevel, mockSize)}
            className="px-4 py-2 min-h-[40px] rounded-md bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            Start Mock
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 pb-24 md:pb-14">
        {/* ======================== HOME ======================== */}
        {path === '/' && (
          <div className="space-y-12">
            <section className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Philippine Civil Service Exam · Prof &amp; Sub-Prof
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-slate-900 dark:text-white">
                  Understand every CSC concept in plain English — no shortcuts.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  Built as a calm visual reviewer with three separate sections: a structured 83-lesson textbook with interactive diagrams, untimed practice Q&amp;A with step-by-step Answer Keys, and 15 randomized timed mock exams targeting the 80.00% passing mark.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/lectures')}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white text-sm font-semibold transition-colors"
                  >
                    Open Reviewer Book <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/mock')}
                    className="px-5 py-3 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:border-blue-600 dark:hover:border-blue-400 transition-colors"
                  >
                    Start Timed Mock #{state.nextMockNumber}
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="inline-flex items-center gap-2 px-3.5 py-3 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-600"
                  >
                    {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{state.theme === 'dark' ? 'Light' : 'Dark'}</span>
                  </button>
                </div>
              </div>

              {/* Road to 80% Panel */}
              <div className="lg:col-span-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <h2 className="font-display text-xl font-semibold">Road to 80.00%</h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {state.streakDays} day streak
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {state.readLessons.length} / {ALL_LESSONS.length}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Lessons marked read</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {practiceAccuracy !== null ? `${practiceAccuracy}%` : '—'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Practice accuracy</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {bestMockPercent !== null ? `${bestMockPercent}%` : '—'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Best mock score</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                      {state.missedQuestions.length}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Items to review</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                  Progress saves automatically on this device. {fullLessonCount} full interactive visual lectures + {QUESTION_BANK.length} deep explanations ready right now.
                </p>
              </div>
            </section>

            {/* 3 Pillars */}
            <section className="grid md:grid-cols-3 gap-6 border-t border-slate-200 dark:border-slate-800 pt-10">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">01 · Reviewer Book</p>
                  <h2 className="font-display text-2xl font-semibold">Visual Lectures</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    7 study parts, {TOTAL_CHAPTERS} chapters, {ALL_LESSONS.length} lessons, plus 6 quick-review Cheat Sheets. Interactive math, logic, grammar, and R.A. 6713 diagrams built right into each lesson.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <button type="button" onClick={() => navigate('/lectures')} className="text-blue-700 dark:text-blue-400 hover:underline">
                    Browse TOC →
                  </button>
                  <button type="button" onClick={() => navigate('/cheat-sheets')} className="text-slate-700 dark:text-slate-300 hover:underline">
                    6 Cheat Sheets
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">02 · Practice Exam</p>
                  <h2 className="font-display text-2xl font-semibold">Q&amp;A + Answer Keys</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Untimed CSE-standard practice across all 6 subjects. Every explanation shows the full step-by-step plain-English solution, a visual drawing, why every wrong choice is a trap, and a 1-line memory rule.
                  </p>
                </div>
                <button type="button" onClick={() => jumpToPractice('all')} className="text-left text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline">
                  Start Practice →
                </button>
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">03 · Exam Simulator</p>
                  <h2 className="font-display text-2xl font-semibold">15 Timed Mocks</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Real CSC pacing (Prof: 3h 10m / 170 items · Sub-Prof: 2h 40m / 165 items). Randomizes questions and A/B/C/D order, tracks missed spots, and advances automatically from Mock #1 to #15.
                  </p>
                </div>
                <button type="button" onClick={() => navigate('/mock')} className="text-left text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline">
                  Open Mock # {state.nextMockNumber} →
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ======================== LECTURES TOC ======================== */}
        {path === '/lectures' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Reviewer Book · 7 Parts · {TOTAL_CHAPTERS} Chapters · {ALL_LESSONS.length} Lessons
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">Table of Contents</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Plain-English textbook lectures with interactive diagrams. {fullLessonCount} full visual lessons published now — remaining items show study outlines linked to Practice Q&amp;A.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/cheat-sheets')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-blue-600"
                >
                  <Layers className="w-4 h-4" /> 6 Cheat Sheets
                </button>
                <div className="inline-flex rounded border border-slate-300 dark:border-slate-700 overflow-hidden text-xs font-semibold">
                  {(['all', 'prof', 'subprof'] as const).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setTocLevel(lv)}
                      className={`px-3 py-2 min-h-[40px] transition-colors ${
                        tocLevel === lv
                          ? 'bg-blue-700 text-white'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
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
                  <section key={part.number} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => togglePart(part.number)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div>
                        <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                          Part {part.number} · {part.subtitle} · {part.levelLabel}
                        </p>
                        <h2 className="font-display text-xl font-semibold mt-0.5">{part.title}</h2>
                      </div>
                      <ChevronDown className={`w-5 h-5 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
                        {visibleChapters.map((chapter) => (
                          <div key={chapter.number} className="px-5 py-4 space-y-2.5">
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
                                    className="w-full py-2.5 text-left flex items-center justify-between gap-3 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                                  >
                                    <div className="min-w-0">
                                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mr-2 tabular-nums">
                                          {lesson.code}
                                        </span>
                                        {lesson.title}
                                      </p>
                                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        {lesson.readMinutes} min read · {lesson.isFullLesson ? 'Full visual lesson' : 'Study outline'}
                                        {isSaved ? ' · Saved' : ''}
                                      </p>
                                    </div>
                                    {isDone ? (
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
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
          <article className="max-w-3xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('/lectures')}
                className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 min-h-[40px]"
              >
                <ChevronLeft className="w-4 h-4" /> Back to Table of Contents
              </button>
              <button
                type="button"
                onClick={() => toggleLessonBookmark(activeLessonMeta.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-blue-600"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    state.bookmarkedLessons.includes(activeLessonMeta.id)
                      ? 'fill-blue-700 text-blue-700 dark:fill-blue-400 dark:text-blue-400'
                      : ''
                  }`}
                />
                {state.bookmarkedLessons.includes(activeLessonMeta.id) ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>

            {activeFullLecture ? (
              <>
                <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
                  <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                    Lesson {activeFullLecture.code} · {activeFullLecture.subjectLabel} ·{' '}
                    {activeFullLecture.level === 'both'
                      ? 'Prof & Sub-Prof'
                      : activeFullLecture.level === 'prof'
                      ? 'Professional Only'
                      : 'Sub-Professional Only'}{' '}
                    · {activeFullLecture.readMinutes} min read
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                    {activeFullLecture.title}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeFullLecture.preview}
                  </p>
                </header>

                <div className="space-y-6">
                  {activeFullLecture.sections.map((section, idx) => {
                    const toneBox =
                      section.tone === 'tip'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900'
                        : section.tone === 'trap'
                        ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900'
                        : section.tone === 'check'
                        ? 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800';

                    return (
                      <section key={idx} className={`rounded-lg border p-5 sm:p-6 space-y-4 ${toneBox}`}>
                        <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
                          {section.heading}
                        </h2>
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
                              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {section.diagramLabel}
                              </p>
                            )}
                            <pre className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                              {section.diagram}
                            </pre>
                          </div>
                        )}
                        {section.interactiveDiagram && (
                          <VisualDiagram kind={section.interactiveDiagram} />
                        )}
                      </section>
                    );
                  })}
                </div>

                {/* Cheat Box */}
                <section className="rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50/80 dark:bg-blue-950/35 p-5 sm:p-6 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300">
                    {activeFullLecture.cheatBox.title}
                  </p>
                  <ul className="space-y-1.5 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                    {activeFullLecture.cheatBox.lines.map((line, i) => (
                      <li key={i}>• {line}</li>
                    ))}
                  </ul>
                </section>
              </>
            ) : (
              <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
                <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                  Lesson {activeLessonMeta.code} · {SUBJECT_LABELS[activeLessonMeta.subject] || 'Reviewer'} · Study Outline
                </p>
                <h1 className="font-display text-3xl font-bold">{activeLessonMeta.title}</h1>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  This chapter is part of your locked 83-lesson Civil Service Exam roadmap. The full illustrated write-up is queued for the next content release — in the meantime, jump straight into the matching Practice Exam Q&amp;A or quick-review Cheat Sheets below.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => jumpToPractice(activeLessonMeta.subject === 'general' ? 'all' : activeLessonMeta.subject)}
                    className="px-4 py-2.5 min-h-[44px] rounded-md bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
                  >
                    Practice {SUBJECT_LABELS[activeLessonMeta.subject] || 'Questions'} →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/cheat-sheets')}
                    className="px-4 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-blue-600"
                  >
                    View Cheat Sheets
                  </button>
                </div>
              </section>
            )}

            {/* Read & Next/Prev Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleLessonRead(activeLessonMeta.id)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-md text-sm font-semibold border transition-colors ${
                    state.readLessons.includes(activeLessonMeta.id)
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
                  }`}
                >
                  {state.readLessons.includes(activeLessonMeta.id) ? 'Completed ✓' : 'Mark Lesson as Read'}
                </button>
                {activeFullLecture?.practiceSubject && (
                  <button
                    type="button"
                    onClick={() => jumpToPractice(activeFullLecture.practiceSubject!)}
                    className="px-4 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold hover:border-blue-600"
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
                    className="px-3.5 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-blue-600"
                  >
                    ← {prevLesson.code}
                  </button>
                )}
                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => navigate(`/lectures/${nextLesson.id}`)}
                    className="px-3.5 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-blue-600"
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
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Appendix · Quick-Review Vault
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">6 Visual Cheat Sheets</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  One-page last-minute review notes for every Civil Service Exam subject.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/lectures')}
                className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
              >
                ← Back to Lectures TOC
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {CHEAT_SHEETS.map((sheet) => (
                <section key={sheet.id} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
                  <div>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{sheet.subtitle}</p>
                    <h2 className="font-display text-xl font-semibold mt-1">{sheet.title}</h2>
                  </div>
                  {sheet.groups.map((grp, gIdx) => (
                    <div key={gIdx} className="space-y-2">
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
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Practice Exam · Untimed Q&amp;A + Full Visual Answer Keys
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">Practice Drills</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Every question reveals a complete, no-shortcut plain-English walkthrough, a visual drawing, why all 3 wrong choices are traps, and a 1-line memory rule.
              </p>
            </div>

            {/* Filters */}
            <div className="space-y-3">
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
                    className={`px-3 py-2 min-h-[38px] rounded border text-xs font-semibold transition-colors ${
                      practiceSubject === sub
                        ? 'bg-blue-700 text-white border-blue-700'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-blue-500'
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
                    className={`px-3 py-1.5 min-h-[36px] rounded border text-xs font-semibold ${
                      practiceFilter === flt
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {flt === 'all'
                      ? 'All Items'
                      : flt === 'missed'
                      ? `Missed (${state.missedQuestions.length})`
                      : `Bookmarked (${state.bookmarkedQuestions.length})`}
                  </button>
                ))}
                <span className="text-slate-300 dark:text-slate-700 px-1">|</span>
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
                    className={`px-3 py-1.5 min-h-[36px] rounded border text-xs font-semibold ${
                      practiceLevel === lv
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-900'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lv === 'all' ? 'All Levels' : lv === 'prof' ? 'Prof' : 'Sub-Prof'}
                  </button>
                ))}
              </div>
            </div>

            {!activeQuestion ? (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-400">No questions match your current filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setPracticeSubject('all');
                    setPracticeFilter('all');
                    setPracticeLevel('all');
                  }}
                  className="px-4 py-2 rounded-md bg-blue-700 text-white text-sm font-semibold"
                >
                  Show All {QUESTION_BANK.length} Questions
                </button>
              </div>
            ) : (
              <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>
                    {SUBJECT_LABELS[activeQuestion.subject]} · {activeQuestion.topic}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums">
                      Item {(practiceCursor % practicePool.length) + 1} / {practicePool.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleQuestionBookmark(activeQuestion.id)}
                      aria-label="Bookmark question"
                      className="inline-flex items-center gap-1 hover:text-blue-700 dark:hover:text-blue-400"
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

                <p className="text-base sm:text-lg font-semibold leading-relaxed whitespace-pre-line text-slate-900 dark:text-white">
                  {activeQuestion.prompt}
                </p>

                <div className="space-y-2.5">
                  {activeQuestion.choices.map((choice, idx) => {
                    const picked = selectedChoice === idx;
                    const isRight = idx === activeQuestion.correctIndex;
                    let cls = 'border-slate-200 dark:border-slate-700 hover:border-blue-500';
                    if (revealed) {
                      if (isRight) cls = 'border-emerald-600 bg-emerald-50/90 dark:bg-emerald-950/40';
                      else if (picked) cls = 'border-rose-600 bg-rose-50/90 dark:bg-rose-950/40';
                    } else if (picked) {
                      cls = 'border-blue-700 bg-blue-50/80 dark:bg-blue-950/40';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={revealed}
                        onClick={() => setSelectedChoice(idx)}
                        className={`w-full text-left p-3.5 min-h-[48px] rounded-md border flex items-start gap-3 transition-colors ${cls}`}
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
                    className="px-5 py-3 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white text-sm font-semibold transition-colors"
                  >
                    Submit &amp; Reveal Full Explanation
                  </button>
                ) : (
                  <div className="space-y-5 border-t border-slate-200 dark:border-slate-800 pt-6">
                    <div className="flex items-center gap-2 font-semibold text-base">
                      {selectedChoice === activeQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="text-emerald-700 dark:text-emerald-400">
                            Correct — Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                          <span className="text-rose-700 dark:text-rose-400">
                            Not quite — Correct Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.
                          </span>
                        </>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-xl font-semibold">
                        {activeQuestion.explanationTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                        {activeQuestion.plainIntro}
                      </p>
                    </div>

                    {activeQuestion.visualDiagram && (
                      <div className="space-y-1.5">
                        <pre className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                          {activeQuestion.visualDiagram}
                        </pre>
                        {activeQuestion.diagramCaption && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {activeQuestion.diagramCaption}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="space-y-3">
                      <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Step-by-Step Solution
                      </p>
                      <div className="space-y-2.5">
                        {activeQuestion.steps.map((step, i) => (
                          <div key={i} className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-1">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{step.label}</p>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{step.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-xs uppercase tracking-wider text-rose-700 dark:text-rose-400">
                        Why Every Other Choice Is a Trap
                      </p>
                      <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {activeQuestion.wrongChoices.map((wc, i) => (
                          <p key={i}>
                            <strong className="font-mono text-slate-900 dark:text-white">
                              Choice {String.fromCharCode(65 + wc.choiceIndex)}:
                            </strong>{' '}
                            {wc.reason}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-md border border-blue-200 dark:border-blue-900 bg-blue-50/80 dark:bg-blue-950/35 p-4 text-sm text-slate-900 dark:text-slate-100">
                      <span className="font-mono text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300 block mb-1">
                        1-Line Memory Rule
                      </span>
                      <strong>{activeQuestion.memoryRule}</strong>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPracticeCursor((c) => (c - 1 + practicePool.length) % practicePool.length);
                            setSelectedChoice(null);
                            setRevealed(false);
                          }}
                          className="px-4 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-blue-600"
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
                          className="px-4 py-2.5 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                        >
                          Next Question →
                        </button>
                      </div>
                      {activeQuestion.relatedLessonId && (
                        <button
                          type="button"
                          onClick={() => navigate(`/lectures/${activeQuestion.relatedLessonId}`)}
                          className="text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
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
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Mock CSC Exam Simulator · 15 Randomized Slots
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">Timed Mock Exams</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Every mock shuffles both question order and A/B/C/D choices, enforces real CSC pacing, and automatically moves you to the next randomized mock slot after submission.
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
                      className={`flex-1 px-3 py-2.5 min-h-[44px] rounded border text-xs sm:text-sm font-semibold ${
                        state.preferredLevel === lv
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {lv === 'prof' ? 'Professional' : 'Sub-Professional'}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {state.preferredLevel === 'prof'
                    ? 'CSC pace: 3h 10m for 170 items (~67 sec/item)'
                    : 'CSC pace: 2h 40m for 165 items (~58 sec/item)'}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Session Length</p>
                <div className="flex gap-2">
                  {([12, 20, 30] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setMockSize(sz)}
                      className={`flex-1 px-3 py-2.5 min-h-[44px] rounded border text-xs sm:text-sm font-semibold tabular-nums ${
                        mockSize === sz
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {sz} items
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Passing mark: 80.00% (same standard as CSC)
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Pick a Mock Slot (Next Suggested: Mock #{state.nextMockNumber})
                </p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => {
                  const doneAttempt = state.mockHistory.find((h) => h.mockNumber === num);
                  const isNext = num === state.nextMockNumber;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => startMock(num, state.preferredLevel, mockSize)}
                      className={`p-3 min-h-[60px] rounded-md border text-center transition-colors ${
                        isNext
                          ? 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-600'
                      }`}
                    >
                      <div className="font-mono text-sm font-bold tabular-nums">Mock #{num}</div>
                      <div className={`text-[11px] mt-0.5 tabular-nums ${isNext ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {doneAttempt ? `${doneAttempt.percent}%` : isNext ? 'Start next' : 'Ready'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {state.mockHistory.length > 0 && (
              <section className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                <h2 className="font-display text-xl font-semibold">Recent Mock Attempts</h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
                  {state.mockHistory.slice(0, 8).map((attempt) => (
                    <div key={attempt.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-medium">
                        Mock #{attempt.mockNumber} · {attempt.level === 'prof' ? 'Prof' : 'Sub-Prof'} · {attempt.completedAt}
                      </span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          attempt.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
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
          <div className="max-w-4xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-sm font-semibold">
                Mock #{activeMockNumber} · {activeMockLevel === 'prof' ? 'Prof' : 'Sub-Prof'} · Item {mockCursor + 1}/{mockItems.length}
              </div>
              <div
                className={`inline-flex items-center gap-1.5 font-mono text-base font-bold tabular-nums ${
                  mockTimeLeft < 60 ? 'text-rose-700 dark:text-rose-400' : 'text-blue-700 dark:text-blue-400'
                }`}
              >
                <Clock className="w-4 h-4" /> {formatClock(mockTimeLeft)}
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="px-4 py-2 min-h-[40px] rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                Submit Exam
              </button>
            </div>

            {confirmSubmit && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-amber-950 dark:text-amber-100">
                  Answered <strong>{Object.keys(mockAnswers).length}</strong> of <strong>{mockItems.length}</strong> items. Ready to submit?
                </p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setConfirmSubmit(false)} className="px-3 py-1.5 rounded border border-amber-400 text-xs font-semibold">
                    Keep Working
                  </button>
                  <button type="button" onClick={finishMock} className="px-3.5 py-1.5 rounded bg-emerald-700 text-white text-xs font-semibold">
                    Yes, Submit Now
                  </button>
                </div>
              </div>
            )}

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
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
                    className={`w-full text-left p-3.5 min-h-[48px] rounded-md border flex items-start gap-3 transition-colors ${
                      mockAnswers[mockCursor] === idx
                        ? 'border-blue-700 bg-blue-50/90 dark:bg-blue-950/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-500'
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
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-amber-700 dark:text-amber-400"
                >
                  <Flag className="w-4 h-4" /> {mockFlags[mockCursor] ? 'Remove Flag' : 'Flag for Review'}
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={mockCursor === 0}
                    onClick={() => setMockCursor((c) => c - 1)}
                    className="px-4 py-2.5 min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 text-sm font-semibold disabled:opacity-40"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    disabled={mockCursor === mockItems.length - 1}
                    onClick={() => setMockCursor((c) => c + 1)}
                    className="px-4 py-2.5 min-h-[44px] rounded-md bg-blue-700 text-white text-sm font-semibold disabled:opacity-40"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>

            {/* Answer Sheet Grid */}
            <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Answer Sheet Navigator (Blue = Answered · Amber = Flagged)
              </p>
              <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-2">
                {mockItems.map((_, idx) => {
                  const answered = mockAnswers[idx] !== undefined;
                  const flagged = !!mockFlags[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMockCursor(idx)}
                      className={`h-10 rounded border font-mono text-xs font-bold tabular-nums ${
                        idx === mockCursor ? 'ring-2 ring-blue-700 ring-offset-1 dark:ring-offset-slate-900' : ''
                      } ${
                        flagged
                          ? 'bg-amber-100 border-amber-500 text-amber-950 dark:bg-amber-950 dark:text-amber-200'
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
          <div className="max-w-3xl mx-auto space-y-6">
            <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-3">
              <Trophy className={`w-10 h-10 mx-auto ${lastResult.attempt.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`} />
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Mock #{lastResult.attempt.mockNumber} · {lastResult.attempt.level === 'prof' ? 'Professional' : 'Sub-Professional'} · Time Used: {formatClock(lastResult.attempt.timeUsedSeconds)}
              </p>
              <h1 className="font-display text-5xl font-bold tabular-nums">{lastResult.attempt.percent}%</h1>
              <p className="text-sm sm:text-base font-semibold">
                {lastResult.attempt.score} / {lastResult.attempt.total} correct ·{' '}
                <span className={lastResult.attempt.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                  {lastResult.attempt.passed ? 'PASSED (80.00% Target Met)' : 'Below 80.00% Target — Review Below'}
                </span>
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => startMock(state.nextMockNumber, state.preferredLevel, mockSize)}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                >
                  <RotateCcw className="w-4 h-4" /> Take Next Randomized Mock (#{state.nextMockNumber})
                </button>
              </div>
            </section>

            {/* Per-Subject Breakdown */}
            <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold">Score Breakdown by Subject</h2>
              <div className="space-y-3">
                {Object.entries(lastResult.attempt.subjectBreakdown).map(([sub, data]) => {
                  const pct = Math.round((data.correct / data.total) * 100);
                  return (
                    <div key={sub} className="space-y-1">
                      <div className="flex justify-between text-xs sm:text-sm font-medium">
                        <span>{SUBJECT_LABELS[sub] || sub}</span>
                        <span className="font-mono tabular-nums">
                          {data.correct}/{data.total} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all ${pct >= 80 ? 'bg-emerald-600' : pct >= 60 ? 'bg-amber-500' : 'bg-rose-600'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Full Visual Answer Key */}
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">Full Visual Answer Key Review</h2>
              {lastResult.items.map((it, idx) => {
                const ok = it.pickedIndex === it.correctChoiceIndex;
                return (
                  <article key={idx} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
                      <span>Item {idx + 1} · {SUBJECT_LABELS[it.question.subject]}</span>
                      <span className={ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                        {ok ? 'CORRECT' : 'MISSED'} · Answer: {String.fromCharCode(65 + it.correctChoiceIndex)}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold whitespace-pre-line">{it.question.prompt}</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{it.question.plainIntro}</p>
                    {it.question.visualDiagram && (
                      <pre className="rounded border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-950 p-3.5 overflow-x-auto font-mono text-xs leading-relaxed">
                        {it.question.visualDiagram}
                      </pre>
                    )}
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                      {it.question.steps.map((s, sIdx) => (
                        <li key={sIdx}>
                          <strong>{s.label}:</strong> {s.detail}
                        </li>
                      ))}
                    </ol>
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300 pt-1">
                      Memory rule: {it.question.memoryRule}
                    </p>
                  </article>
                );
              })}
            </section>
          </div>
        )}

        {/* ======================== LEGAL / INFO PAGES ======================== */}
        {['/about', '/privacy', '/terms', '/disclaimer'].includes(path) && (
          <article className="max-w-3xl mx-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
            {path === '/about' && (
              <>
                <h1 className="font-display text-3xl font-bold">About CSC Visual Reviewer</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  CSC Visual Reviewer is a free, independent educational website built for Philippine Civil Service Exam (CSE-PPT Professional and Sub-Professional) reviewees. It combines three separate study tools in one clean app: a structured visual Reviewer Book, untimed Practice Exams with complete no-shortcut plain-English Answer Keys, and 15 randomized timed Mock Exams.
                </p>
              </>
            )}
            {path === '/privacy' && (
              <>
                <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Your lesson progress, bookmarks, study streaks, and mock exam scores are stored locally in your own browser via localStorage. No account or personal password is required.
                </p>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  When advertising is active (such as Google AdSense or AdSense Offerwall), third-party vendors including Google may use cookies to serve relevant ads based on prior visits. We respect your rights under the Philippine Data Privacy Act of 2012 (R.A. 10173).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetProgress}
                    className="px-3.5 py-2 rounded border border-rose-300 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  >
                    Clear All Local Study Data on This Device
                  </button>
                </div>
              </>
            )}
            {path === '/terms' && (
              <>
                <h1 className="font-display text-3xl font-bold">Terms of Use</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  All lectures, diagrams, Cheat Sheets, and practice questions are provided for personal, non-commercial exam preparation. Practice scores and mock ratings are study guides only and do not guarantee passing any official Civil Service examination.
                </p>
              </>
            )}
            {path === '/disclaimer' && (
              <>
                <h1 className="font-display text-3xl font-bold">Disclaimer</h1>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  CSC Visual Reviewer is an independent study resource and is NOT affiliated with, endorsed by, sponsored by, or connected to the Civil Service Commission (CSC) of the Philippines. Always verify official announcements, schedules, fees, and policies directly at csc.gov.ph.
                </p>
              </>
            )}
            <p className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800">
              AdSense mode: {ADSENSE_CONFIG.enabled ? 'Active' : 'Pre-approval preview'}
            </p>
          </article>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 px-4 sm:px-6 mb-16 md:mb-0">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>CSC Visual Reviewer · Independent study guide (not affiliated with CSC).</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => navigate('/about')} className="hover:text-blue-700 dark:hover:text-blue-400">About</button>
            <button type="button" onClick={() => navigate('/privacy')} className="hover:text-blue-700 dark:hover:text-blue-400">Privacy Policy</button>
            <button type="button" onClick={() => navigate('/terms')} className="hover:text-blue-700 dark:hover:text-blue-400">Terms</button>
            <button type="button" onClick={() => navigate('/disclaimer')} className="hover:text-blue-700 dark:hover:text-blue-400">Disclaimer</button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-4 h-16" aria-label="Mobile navigation">
        {[
          { label: 'Home', icon: Home, to: '/' },
          { label: 'Lectures', icon: BookOpen, to: '/lectures' },
          { label: 'Practice', icon: ClipboardCheck, to: '/practice' },
          { label: 'Mocks', icon: FileText, to: '/mock' },
        ].map(({ label, icon: Icon, to }) => {
          const active = to === '/' ? path === '/' : path.startsWith(to) || (to === '/lectures' && path === '/cheat-sheets');
          return (
            <button
              key={to}
              type="button"
              onClick={() => navigate(to)}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] text-[11px] font-semibold ${
                active ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
