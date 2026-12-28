import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckSquare,
  FileCheck2,
  Landmark,
  Layers,
  Moon,
  Scale,
  Sun,
} from 'lucide-react';
import { SUBJECT_LABELS } from '../data/toc';
import { isPlainLeftClick, toPublicHref } from './BrandChrome';
import { LessonMeta, SubjectId } from '../types';

interface HomeViewProps {
  lessons: LessonMeta[];
  fullLessonIds: string[];
  totalChapters: number;
  totalQuestions: number;
  readCount: number;
  missedCount: number;
  streakDays: number;
  nextMockNumber: number;
  practiceAccuracy: number | null;
  bestMockPercent: number | null;
  dark: boolean;
  onToggleTheme: () => void;
  onNavigate: (to: string) => void;
  onPracticeSubject: (subject: SubjectId | 'all') => void;
}

const SUBJECT_TILES: {
  id: SubjectId;
  title: string;
  desc: string;
  level: string;
  Icon: typeof Calculator;
}[] = [
  {
    id: 'numerical',
    title: 'Numerical Ability',
    desc: 'Fractions, decimals, percentages, ratios, work rate, and word problems — no calculator.',
    level: 'Prof & Sub-Prof',
    Icon: Calculator,
  },
  {
    id: 'english',
    title: 'Verbal — English',
    desc: 'Subject-verb agreement, neighbor rule, vocabulary, error spotting, and reading comprehension.',
    level: 'Prof & Sub-Prof',
    Icon: BookOpen,
  },
  {
    id: 'filipino',
    title: 'Verbal — Filipino',
    desc: 'Wastong gamit (nang/ng, din/rin, may/mayroon), talasalitaan, and pag-unawa sa binasa.',
    level: 'Prof & Sub-Prof',
    Icon: Layers,
  },
  {
    id: 'analytical',
    title: 'Analytical Ability',
    desc: 'Syllogism circles, word analogies, number & letter series, and data interpretation charts.',
    level: 'Professional Only',
    Icon: Scale,
  },
  {
    id: 'clerical',
    title: 'Clerical Ability',
    desc: 'Standard alphabetizing, filing rules, spelling checks, and rapid error-spotting drills.',
    level: 'Sub-Professional Only',
    Icon: FileCheck2,
  },
  {
    id: 'geninfo',
    title: 'General Information',
    desc: '1987 Constitution, R.A. 6713 (15 working days & SALN), peace, human rights, and environment.',
    level: 'Prof & Sub-Prof',
    Icon: Landmark,
  },
];

export function HomeView({
  lessons,
  fullLessonIds,
  totalChapters,
  totalQuestions,
  readCount,
  missedCount,
  streakDays,
  nextMockNumber,
  practiceAccuracy,
  bestMockPercent,
  dark,
  onToggleTheme,
  onNavigate,
  onPracticeSubject,
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId | 'general'>('all');

  const fullSet = useMemo(() => new Set(fullLessonIds), [fullLessonIds]);
  const labels = SUBJECT_LABELS as Record<string, string>;

  const lessonsPercent = lessons.length ? Math.round((readCount / lessons.length) * 100) : 0;
  const targetScore = bestMockPercent ?? practiceAccuracy ?? 0;
  const targetBar = Math.min(100, Math.max(0, targetScore));

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = lessons.filter((l) => {
      const matchSubject = subjectFilter === 'all' || l.subject === subjectFilter;
      if (!matchSubject) return false;
      if (!q) return fullSet.has(l.id);
      return (
        l.code.toLowerCase().includes(q) ||
        l.title.toLowerCase().includes(q) ||
        (labels[l.subject] || '').toLowerCase().includes(q)
      );
    });
    return filtered.slice(0, 8);
  }, [lessons, fullSet, labels, query, subjectFilter]);

  const go = (e: React.MouseEvent, to: string) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="lp">
      <section className="hero">
        <p className="eyebrow">Philippine Civil Service Exam &middot; Prof &amp; Sub-Prof</p>
        <h1>
          CSC Visual Reviewer
          <span>Plain-English Guide &middot; No Shortcuts</span>
        </h1>
        <p className="sub">
          Read illustrated textbook lectures, practice untimed CSE-standard Q&amp;A with step-by-step Answer Keys, and take 15 randomized timed mock exams targeting 80.00%.
        </p>

        <div className="hero-cta">
          <a href={toPublicHref('/lectures')} className="btn" onClick={(e) => go(e, '/lectures')}>
            Open Reviewer Book <ArrowRight className="w-4 h-4" />
          </a>
          <a href={toPublicHref('/mock')} className="btn btn--ghost" onClick={(e) => go(e, '/mock')}>
            Start Timed Mock #{nextMockNumber}
          </a>
        </div>

        <div className="hsearch">
          <div className="hsearch-row">
            <select
              aria-label="Filter lessons by subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as 'all' | SubjectId | 'general')}
            >
              <option value="all">All Subjects</option>
              <option value="general">Getting Started</option>
              <option value="numerical">Numerical Ability</option>
              <option value="english">Verbal — English</option>
              <option value="filipino">Verbal — Filipino</option>
              <option value="analytical">Analytical (Prof)</option>
              <option value="clerical">Clerical (Sub-Prof)</option>
              <option value="geninfo">General Information</option>
            </select>
            <input
              type="search"
              placeholder="Search any lesson (e.g. percent, nang, SALN)…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {query.trim() || subjectFilter !== 'all' ? (
            searchResults.length > 0 ? (
              <ul className="hsearch-res">
                {searchResults.map((l) => (
                  <li key={l.id}>
                    <span className="truncate">
                      <strong>{l.code}</strong> {l.title}{' '}
                      <span className="text-xs text-[var(--mu)]">
                        {fullSet.has(l.id) ? '(Full Lesson)' : '(Outline)'}
                      </span>
                    </span>
                    <a href={toPublicHref(`/lectures/${l.id}`)} onClick={(e) => go(e, `/lectures/${l.id}`)}>
                      Read →
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="hsearch-note">
                No matching lesson found. Try a shorter keyword like &ldquo;fraction&rdquo;, &ldquo;verb&rdquo;, or &ldquo;clock&rdquo;.
              </p>
            )
          ) : (
            <p className="hsearch-note">
              {fullLessonIds.length} full illustrated lessons live · {lessons.length} total lessons across {totalChapters} chapters · {totalQuestions} detailed practice explanations.
            </p>
          )}
        </div>
      </section>

      <div className="sec-h">
        <h2>Your Progress</h2>
        <a href={toPublicHref('/lectures')} onClick={(e) => go(e, '/lectures')}>
          Open full TOC →
        </a>
      </div>

      <section className="relgrid">
        <a href={toPublicHref('/lectures')} className="relcard" onClick={(e) => go(e, '/lectures')}>
          <h3>Reviewer Book Progress</h3>
          <p className="relmeta">
            {fullLessonIds.length} full visual write-ups ready · {totalChapters} chapters
          </p>
          <div className="rbar">
            <i style={{ width: `${Math.max(4, lessonsPercent)}%` }} />
          </div>
          <div className="rstat">
            <span>
              {readCount} of {lessons.length} lessons read
            </span>
            <strong>{lessonsPercent}%</strong>
          </div>
        </a>

        <a href={toPublicHref('/practice')} className="relcard" onClick={(e) => go(e, '/practice')}>
          <h3>Road to 80.00% Passing Mark</h3>
          <p className="relmeta">
            {streakDays} day streak · {missedCount} items marked to review
          </p>
          <div className="rbar">
            <i style={{ width: `${Math.max(4, targetBar)}%` }} />
          </div>
          <div className="rstat">
            <span>Best Mock: {bestMockPercent !== null ? `${bestMockPercent}%` : '—'}</span>
            <span>Practice: {practiceAccuracy !== null ? `${practiceAccuracy}%` : '—'}</span>
          </div>
        </a>
      </section>

      <div className="sec-h">
        <h2>Three Ways to Study</h2>
        <a href={toPublicHref('/cheat-sheets')} onClick={(e) => go(e, '/cheat-sheets')}>
          View 6 cheat sheets →
        </a>
      </div>

      <section className="agrid">
        <a href={toPublicHref('/lectures')} className="acard" onClick={(e) => go(e, '/lectures')}>
          <span className="eyebrow">01 · Lectures</span>
          <h3>Reviewer Book</h3>
          <p>
            7 study parts, {totalChapters} chapters, and {lessons.length} lessons with plain-English visual diagrams and quick memory boxes.
          </p>
        </a>

        <a href={toPublicHref('/practice')} className="acard" onClick={(e) => go(e, '/practice')}>
          <span className="eyebrow">02 · Practice</span>
          <h3>Q&amp;A + Answer Keys</h3>
          <p>
            Untimed CSE-standard drills with full step-by-step solutions, drawings, and explanations for all 3 wrong choices.
          </p>
        </a>

        <a href={toPublicHref('/mock')} className="acard" onClick={(e) => go(e, '/mock')}>
          <span className="eyebrow">03 · Mock Exam</span>
          <h3>15 Timed Simulators</h3>
          <p>
            Realistic pacing (3h 10m Prof / 2h 40m Sub-Prof) that shuffles question order and A/B/C/D choices automatically.
          </p>
        </a>
      </section>

      <section className="spot-banner">
        <p className="spot-eye">Timed Exam Simulator &middot; 80.00% Target</p>
        <h2>Ready for Mock #{nextMockNumber}?</h2>
        <p className="spot-sub">
          Practice staying calm under the clock — every mock advances automatically once you finish.
        </p>
        <a href={toPublicHref('/mock')} className="btn" onClick={(e) => go(e, '/mock')}>
          Launch Mock #{nextMockNumber} <ArrowRight className="w-4 h-4" />
        </a>
      </section>

      <div className="sec-h">
        <h2>Drill by Subject</h2>
        <a href={toPublicHref('/practice')} onClick={(e) => go(e, '/practice')}>
          All {totalQuestions} questions →
        </a>
      </div>

      <section className="ph-grid">
        {SUBJECT_TILES.map(({ id, title, desc, level, Icon }) => (
          <a
            key={id}
            href={toPublicHref('/practice')}
            className="tile"
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              onPracticeSubject(id);
            }}
          >
            <span className="ic" aria-hidden="true">
              <Icon />
            </span>
            <h2>{title}</h2>
            <p>{desc}</p>
            <span className="go">Practice {level} →</span>
          </a>
        ))}
      </section>

      <section className="edcard">
        <h2>How to Pass the Civil Service Exam at 80.00%</h2>
        <p>
          You do not need shortcuts or college math tricks to pass the CSE-PPT. Use this reviewer in three simple passes:
        </p>
        <ul>
          <li>
            <strong>1. Read Lectures slowly first</strong> — understand each rule in plain English and check the quick memory box at the end.
          </li>
          <li>
            <strong>2. Drill Practice Q&amp;A untimed</strong> — read every explanation and wrong-choice trap, even on items you answered correctly.
          </li>
          <li>
            <strong>3. Build speed with Mock Exams</strong> — aim for ~67 seconds per item (Professional) or ~58 seconds per item (Sub-Professional).
          </li>
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--line)] mt-3">
          <span className="text-xs text-[var(--mu)] inline-flex items-center gap-1.5">
            <CheckSquare className="w-4 h-4 text-[var(--pri)]" /> Progress saved automatically on this device.
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full border border-[var(--line)] bg-[var(--soft)] text-xs font-bold text-[var(--ink)] cursor-pointer"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </section>
    </div>
  );
}
