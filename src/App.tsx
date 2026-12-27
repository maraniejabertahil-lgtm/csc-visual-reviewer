import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ClipboardCheck,
  FileText,
  Flag,
  Home,
  Moon,
  RotateCcw,
  Sun,
  Trophy,
  XCircle,
} from 'lucide-react';

// ============================================================
// ADSENSE OFFERWALL CONFIG
// Keep enabled: false while testing & waiting for AdSense approval.
// Once approved, turn on Offerwall inside AdSense -> Privacy & messaging
// and exclude the paths listed below so visitors get 1 free taste first.
// ============================================================
const ADSENSE_CONFIG = {
  enabled: false,
  publisherId: '', // e.g., 'ca-pub-0000000000000000'
  excludedPaths: ['/', '/lectures', '/mock', '/about', '/privacy', '/terms', '/disclaimer'],
};

type SubjectId = 'numerical' | 'english' | 'filipino' | 'analytical' | 'clerical' | 'geninfo';
type ExamLevel = 'prof' | 'subprof';

interface Lecture {
  id: string;
  code: string;
  title: string;
  subject: string;
  level: 'Both' | 'Prof Only' | 'Sub-Prof Only';
  readMinutes: number;
  intro: string;
  sections: {
    heading: string;
    body: string[];
    diagram?: string;
    interactive?: 'percent-bar' | 'work-rate';
  }[];
  rule: string;
  practiceSubject?: SubjectId;
}

interface Question {
  id: string;
  subject: SubjectId;
  level: 'both' | 'prof' | 'subprof';
  topic: string;
  lessonId?: string;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  plainIntro: string;
  steps: string[];
  wrongReasons: Record<number, string>;
  memoryRule: string;
}

interface MockAttempt {
  mockNumber: number;
  level: ExamLevel;
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  date: string;
}

interface SavedState {
  readLessons: string[];
  missedIds: string[];
  correctIds: string[];
  nextMockNumber: number;
  history: MockAttempt[];
  dark: boolean;
  level: ExamLevel;
}

const STORAGE_KEY = 'csc_visual_reviewer_v1';

const DEFAULT_STATE: SavedState = {
  readLessons: [],
  missedIds: [],
  correctIds: [],
  nextMockNumber: 1,
  history: [],
  dark: false,
  level: 'prof',
};

const SUBJECT_LABELS: Record<SubjectId, string> = {
  numerical: 'Numerical Ability',
  english: 'Verbal — English',
  filipino: 'Verbal — Filipino',
  analytical: 'Analytical Ability',
  clerical: 'Clerical Ability',
  geninfo: 'General Information',
};

const LECTURES: Lecture[] = [
  {
    id: '1.1',
    code: '1.1',
    title: 'Professional vs. Sub-Professional: What Is the Difference?',
    subject: 'Getting Started',
    level: 'Both',
    readMinutes: 4,
    intro:
      'Think of the Civil Service Exam like two different driver’s licenses. Both need an 80.00% score to pass, but they unlock different government jobs and have slightly different exam subjects.',
    sections: [
      {
        heading: 'Side-by-Side Comparison',
        body: [
          'Professional Level (170 items, 3 hrs 10 mins) includes Analytical Ability (logic, word analogies, data charts). It qualifies you for both first-level and second-level government roles.',
          'Sub-Professional Level (165 items, 2 hrs 40 mins) replaces Analytical Ability with Clerical Ability (alphabetizing, filing, checking errors). It qualifies you for clerical and first-level roles.',
        ],
        diagram:
          'PROFESSIONAL (170 items · 3h 10m)\n  English + Filipino + Math + General Info + ANALYTICAL\n\nSUB-PROFESSIONAL (165 items · 2h 40m)\n  English + Filipino + Math + General Info + CLERICAL\n\nPassing mark for BOTH = 80.00%',
      },
      {
        heading: 'How to Pick Your Level',
        body: [
          'If you finished a 4-year college degree (or are comfortable with reading and logic charts), Professional gives you wider job options. If you prefer office/filing rules over logic puzzles, Sub-Professional is a strong match.',
        ],
      },
    ],
    rule: 'Same 80.00% passing goal — Professional adds Analytical, Sub-Professional adds Clerical.',
    practiceSubject: 'geninfo',
  },
  {
    id: '4.1',
    code: '4.1',
    title: 'Percentages Made Easy (No Calculator!)',
    subject: 'Numerical Ability',
    level: 'Both',
    readMinutes: 6,
    intro:
      'You are NOT allowed a calculator in the Civil Service Exam. Good news: you never need ugly long multiplication to solve percentages. Just break every percent into friendly building blocks: 10%, 5%, and 1%.',
    sections: [
      {
        heading: 'The 3 Easy Moves',
        body: [
          'To find 10%: move the decimal dot 1 step left. (10% of 800 = 80.)',
          'To find 5%: cut 10% in half. (5% of 800 = 40.)',
          'To find 1%: move the decimal dot 2 steps left. (1% of 800 = 8.)',
        ],
        interactive: 'percent-bar',
      },
      {
        heading: 'Example: What is 15% of ₱800?',
        body: [
          'Step 1: Find 10% of 800 → move the dot 1 step left → ₱80.',
          'Step 2: Find 5% of 800 → half of ₱80 → ₱40.',
          'Step 3: Add them together → ₱80 + ₱40 = ₱120. Done — zero calculator needed!',
        ],
      },
    ],
    rule: 'Build any percent from 10% (dot left 1), 5% (half of 10%), and 1% (dot left 2).',
    practiceSubject: 'numerical',
  },
  {
    id: '7.4',
    code: '7.4',
    title: 'Work Rate: Working Together (The Zero-Fraction Method)',
    subject: 'Numerical Ability',
    level: 'Both',
    readMinutes: 5,
    intro:
      'Most people freeze when teachers write 1/4 + 1/6 = 1/x. Forget fractions! Pretend the job is typing easy pages (or baking pizzas) and solve it like a normal everyday story.',
    sections: [
      {
        heading: 'Try It Yourself',
        body: [
          'Pick a number that BOTH hours divide into cleanly (for 4 and 6, pick 12 pages). Find how many pages each person finishes in 1 hour, add their speeds together, then divide the total job by the combined speed.',
        ],
        interactive: 'work-rate',
      },
    ],
    rule: 'Never guess above the fastest worker — working together is ALWAYS faster than the fastest person alone.',
    practiceSubject: 'numerical',
  },
  {
    id: '10.3',
    code: '10.3',
    title: 'The Neighbor Rule (Neither… Nor / Either… Or)',
    subject: 'Verbal — English',
    level: 'Both',
    readMinutes: 4,
    intro:
      'When a sentence uses “neither… nor” or “either… or”, ignore the FIRST subject completely. Look ONLY at the subject sitting right next to the verb blank — its neighbor decides the answer.',
    sections: [
      {
        heading: 'Compare Both Versions',
        body: [
          '“Neither the supervisors nor the clerk ___ here.” → Closest word to blank is “clerk” (singular) → use WAS.',
          '“Neither the clerk nor the supervisors ___ here.” → Closest word to blank is “supervisors” (plural) → use WERE.',
        ],
        diagram:
          'Neither [ignore this] nor [CLOSEST WORD] → matches the verb!\n\n  ...nor the clerk (1 person)        → was\n  ...nor the supervisors (many)      → were',
      },
    ],
    rule: 'With neither/nor and either/or, the verb ALWAYS copies the noun closest to it.',
    practiceSubject: 'english',
  },
  {
    id: '15.1',
    code: '15.1',
    title: 'Nang vs. Ng, Din/Rin & May vs. Mayroon',
    subject: 'Verbal — Filipino',
    level: 'Both',
    readMinutes: 5,
    intro:
      'Filipino Wastong Gamit is easy points once you stop guessing by sound and use simple word-check tests.',
    sections: [
      {
        heading: 'Nang vs. Ng',
        body: [
          'Use NANG when it means “when/noong”, “so that/upang”, answers “how/paano”, or sits between repeated verbs (ex: “takbo nang takbo”).',
          'Use NG when it answers “what/ano” or “whose/nino”, and is followed directly by a noun (ex: “uminom ng tubig”).',
        ],
      },
      {
        heading: 'Din/Rin and Daw/Raw',
        body: [
          'If the word BEFORE ends in a vowel (a, e, i, o, u) or w/y → use RIN / RAW / RITO.',
          'If the word BEFORE ends in a regular consonant → use DIN / DAW / DITO.',
        ],
      },
    ],
    rule: 'Nang = paano / noong / upang / ulit-salita. Ng = ano / nino + noun.',
    practiceSubject: 'filipino',
  },
  {
    id: '26.2',
    code: '26.2',
    title: 'R.A. 6713 & the 15-Working-Day Reply Rule',
    subject: 'General Information',
    level: 'Both',
    readMinutes: 4,
    intro:
      'Under Republic Act 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), government workers must answer letters and requests from the public promptly.',
    sections: [
      {
        heading: 'Working Days vs. Calendar Days',
        body: [
          'The CSC loves testing the difference between “calendar days” and “working days.” Under R.A. 6713, the deadline is 15 WORKING days — meaning Monday to Friday only, skipping Saturdays, Sundays, and holidays.',
          'Also remember SALN (Statement of Assets, Liabilities, and Net Worth): filed every year on or before April 30.',
        ],
        diagram:
          'Week 1: Mon Tue Wed Thu Fri [Sat Sun off]  =  5 working days\nWeek 2: Mon Tue Wed Thu Fri [Sat Sun off]  = 10 working days\nWeek 3: Mon Tue Wed Thu Fri [Sat Sun off]  = 15 working days\n\nTotal span = 19 calendar days (not 15!)',
      },
    ],
    rule: 'R.A. 6713 = 15 WORKING days (skip weekends). SALN = yearly by April 30.',
    practiceSubject: 'geninfo',
  },
];

const CHEAT_SHEETS = [
  {
    title: 'Math Without a Calculator',
    items: [
      '10% = move dot 1 step left · 5% = half of 10% · 1% = move dot 2 steps left',
      'Two discounts in a row = solve ONE at a time (never add 20% + 10% = 30%)',
      'Percent increase/decrease = always divide by the OLD (starting) price',
      'Work rate = pick an easy total job (LCM), add hourly speeds, divide total by combined speed',
    ],
  },
  {
    title: 'English & Filipino Quick Traps',
    items: [
      'Ignore “along with / together with / as well as” when matching subject and verb',
      'Neither… nor / Either… or = verb matches the CLOSEST noun',
      'Affect = verb (to change) · Effect = noun (the result)',
      'DIN/DAW after consonants · RIN/RAW after vowels (a,e,i,o,u) or w, y',
    ],
  },
  {
    title: 'Constitution, R.A. 6713 & Environment',
    items: [
      '3 Branches: Executive (enforces), Legislative (makes laws), Judicial (interprets)',
      '3 Constitutional Commissions: CSC, COMELEC, COA',
      'R.A. 6713: act on public letters within 15 WORKING days · SALN due April 30',
      'R.A. 9003: Solid Waste Management · R.A. 8749: Clean Air · R.A. 9275: Clean Water',
    ],
  },
];

const QUESTIONS: Question[] = [
  {
    id: 'q-num-1',
    subject: 'numerical',
    level: 'both',
    topic: 'Percentages',
    lessonId: '4.1',
    prompt: 'A jacket priced at ₱800 is given a 15% discount. What is the new sale price?',
    choices: ['₱640', '₱680', '₱720', '₱760'],
    correctIndex: 1,
    plainIntro: 'First find 15% of ₱800 using the 10% + 5% trick, then subtract that discount from ₱800.',
    steps: [
      '10% of ₱800 = ₱80 (move decimal 1 step left).',
      '5% of ₱800 = ₱40 (half of ₱80).',
      'Total 15% discount = ₱80 + ₱40 = ₱120.',
      'Sale price = ₱800 − ₱120 = ₱680.',
    ],
    wrongReasons: {
      0: 'That subtracts 20% (₱160) instead of 15%.',
      2: 'That subtracts only 10% (₱80), forgetting the extra 5%.',
      3: 'That subtracts only 5% (₱40), forgetting the 10%.',
    },
    memoryRule: 'Always subtract the discount from the original price to get the sale price.',
  },
  {
    id: 'q-num-2',
    subject: 'numerical',
    level: 'both',
    topic: 'Work Rate',
    lessonId: '7.4',
    prompt: 'Ana can finish a report in 4 hours alone. Ben can finish the same report in 6 hours alone. Working together, how long will they take?',
    choices: ['2 hours', '2 hours 24 minutes', '3 hours', '5 hours'],
    correctIndex: 1,
    plainIntro: 'Use the Zero-Fraction Method! Imagine the report has 12 easy pages (since both 4 and 6 divide into 12 cleanly).',
    steps: [
      'Ana’s speed: 12 ÷ 4 = 3 pages per hour.',
      'Ben’s speed: 12 ÷ 6 = 2 pages per hour.',
      'Together: 3 + 2 = 5 pages per hour.',
      'Time: 12 ÷ 5 = 2.4 hours. Since 0.4 × 60 mins = 24 mins, the answer is 2 hours 24 minutes.',
    ],
    wrongReasons: {
      0: 'That would require 6 pages/hr (two Anas working together). Ben is slightly slower.',
      2: 'Too slow — 3 hours would happen only if both workers were as slow as Ben.',
      3: 'Never average the two times! Working together must beat the fastest worker (4 hrs).',
    },
    memoryRule: '0.4 hour = 4 tenths of 60 mins = 24 minutes.',
  },
  {
    id: 'q-num-3',
    subject: 'numerical',
    level: 'both',
    topic: 'Successive Discounts',
    lessonId: '4.1',
    prompt: 'An item costs ₱1,000. It receives a 20% discount, then an extra 10% off the discounted price. What is the final price?',
    choices: ['₱700', '₱720', '₱750', '₱800'],
    correctIndex: 1,
    plainIntro: 'NEVER add 20% + 10% = 30%. Apply each discount one step at a time on the new price.',
    steps: [
      'First 20% off ₱1,000 = ₱200 off → new price is ₱800.',
      'Second 10% off ₱800 = ₱80 off (NOT ₱100!).',
      'Final price = ₱800 − ₱80 = ₱720.',
    ],
    wrongReasons: {
      0: 'Classic trap! Adding 20% + 10% = 30% gives ₱700, which is wrong.',
      2: 'That cuts 25% off total instead of applying 20% then 10%.',
      3: 'That stopped after the first 20% discount and forgot the extra 10%.',
    },
    memoryRule: 'Two discounts in a row = two separate steps.',
  },
  {
    id: 'q-eng-1',
    subject: 'english',
    level: 'both',
    topic: 'Subject–Verb Agreement',
    lessonId: '10.3',
    prompt: 'Neither the supervisors nor the clerk ___ notified about the schedule change yesterday.',
    choices: ['were', 'was', 'are', 'have been'],
    correctIndex: 1,
    plainIntro: 'Use the Neighbor Rule: ignore “the supervisors” and match ONLY the noun closest to the blank.',
    steps: [
      'The word “yesterday” signals PAST tense.',
      'Closest noun to the blank is “the clerk” (singular = 1 person).',
      'Singular + past tense = “was”.',
    ],
    wrongReasons: {
      0: '“were” matches “supervisors” (plural), which is too far from the blank.',
      2: '“are” is plural and present tense — wrong on both counts.',
      3: '“have been” is plural and does not fit “yesterday”.',
    },
    memoryRule: 'With neither… nor, the verb copies its closest neighbor.',
  },
  {
    id: 'q-eng-2',
    subject: 'english',
    level: 'both',
    topic: 'Confused Words',
    prompt: 'The heavy rain had a serious ___ on commuter travel this morning.',
    choices: ['affect', 'effect', 'effective', 'affected'],
    correctIndex: 1,
    plainIntro: 'Spot the word “serious” right before the blank. It is describing a NOUN (a thing/result).',
    steps: [
      '“had a serious ___” needs a noun meaning “result”.',
      'AFFECT is usually a verb (action: to change).',
      'EFFECT is usually a noun (result). Therefore, “effect” is correct.',
    ],
    wrongReasons: {
      0: '“affect” is the action verb, not the noun result.',
      2: '“effective” is an adjective — you cannot say “a serious effective”.',
      3: '“affected” is a past-tense verb/adjective, not a noun.',
    },
    memoryRule: 'Affect = Action (verb). Effect = End result (noun).',
  },
  {
    id: 'q-fil-1',
    subject: 'filipino',
    level: 'both',
    topic: 'Wastong Gamit',
    lessonId: '15.1',
    prompt: 'Nag-aral siya ___ mabuti upang makapasa sa pagsusulit.',
    choices: ['ng', 'nang', 'na', 'kung'],
    correctIndex: 1,
    plainIntro: 'Check what question the blank answers: PAANO siya nag-aral? (How did he/she study?)',
    steps: [
      'When answering “paano” (how) or describing a verb (“nag-aral”), use NANG.',
      'Use NG only when followed by a noun answering “ano” or “nino”.',
      'So the correct sentence is: “Nag-aral siya nang mabuti.”',
    ],
    wrongReasons: {
      0: '“ng” is used before nouns (ex: bumili ng libro), not adverbs like “mabuti”.',
      2: '“na” changes the meaning and sounds awkward before “mabuti” here.',
      3: '“kung” means “if”, which makes no sense in this sentence.',
    },
    memoryRule: 'Answers “paano?” → use NANG.',
  },
  {
    id: 'q-fil-2',
    subject: 'filipino',
    level: 'both',
    topic: 'Din vs. Rin',
    lessonId: '15.1',
    prompt: 'Sasama ___ ako sa pagpupulong bukas ng umaga.',
    choices: ['din', 'rin', 'daw', 'dito'],
    correctIndex: 1,
    plainIntro: 'Look at the VERY LAST letter of the word before the blank: “sasamA”.',
    steps: [
      '“Sasama” ends in “a”, which is a vowel (patinig).',
      'After a vowel (a, e, i, o, u) or w/y, use RIN (not din).',
    ],
    wrongReasons: {
      0: '“din” is used after regular consonants (ex: pupunta? no, kakain din).',
      2: '“daw” means “reportedly/they said” and also belongs after consonants.',
      3: '“dito” means “here”, which breaks the meaning.',
    },
    memoryRule: 'Ends in vowel or w/y → RIN / RAW / RITO.',
  },
  {
    id: 'q-ana-1',
    subject: 'analytical',
    level: 'prof',
    topic: 'Logical Reasoning',
    prompt: 'All permanent employees receive benefits. Some clerks are permanent employees. Which statement MUST be true?',
    choices: [
      'All clerks receive benefits.',
      'Some clerks receive benefits.',
      'No clerks receive benefits.',
      'All who receive benefits are clerks.',
    ],
    correctIndex: 1,
    plainIntro: 'Draw two circles: small “Permanent” circle completely inside big “Benefits” circle. Then overlap “Clerks” slightly into “Permanent”.',
    steps: [
      'Anyone in the overlap between Clerks and Permanent is automatically inside Benefits.',
      'Because the clue says “SOME” clerks (not all), we can ONLY guarantee “Some clerks receive benefits.”',
    ],
    wrongReasons: {
      0: 'Too extreme! Clue only says SOME clerks, never ALL.',
      2: 'Directly contradicts the overlap inside the Permanent circle.',
      3: 'Other positions besides clerks can also be permanent employees.',
    },
    memoryRule: 'Never upgrade “SOME” into “ALL”.',
  },
  {
    id: 'q-cle-1',
    subject: 'clerical',
    level: 'subprof',
    topic: 'Alphabetizing',
    prompt: 'Which name comes FIRST in standard alphabetical filing order?',
    choices: ['Santos, Maria C.', 'Santos, Mario A.', 'Santos, Maricel B.', 'Santos, Mark D.'],
    correctIndex: 0,
    plainIntro: 'All last names are identical (“Santos”), so compare the first names letter by letter.',
    steps: [
      'Compare the first 4 letters: M-a-r-i (Maria, Maricel, Mario) beats M-a-r-k (Mark).',
      'Compare the 5th letter: MariA comes before MariC (Maricel) and MariO (Mario).',
      'So “Santos, Maria C.” comes first.',
    ],
    wrongReasons: {
      1: 'M-a-r-i-o comes after M-a-r-i-a and M-a-r-i-c.',
      2: 'M-a-r-i-c comes after M-a-r-i-a.',
      3: 'M-a-r-k comes after every M-a-r-i name.',
    },
    memoryRule: 'Compare one letter at a time — stop at the very first letter that differs.',
  },
  {
    id: 'q-gen-1',
    subject: 'geninfo',
    level: 'both',
    topic: 'R.A. 6713',
    lessonId: '26.2',
    prompt: 'Under R.A. 6713, public officials must respond to letters, telegrams, or other means of communication from the public within how many days?',
    choices: ['10 calendar days', '15 calendar days', '15 working days', '30 working days'],
    correctIndex: 2,
    plainIntro: 'Pay close attention to the wording: R.A. 6713 always specifies WORKING days (skipping weekends and holidays).',
    steps: [
      '15 is the required count.',
      'Working days (Mon–Fri) is the exact legal rule — NOT calendar days.',
    ],
    wrongReasons: {
      0: 'Too short and wrong day type.',
      1: 'Common trap! Calendar days counts weekends, which R.A. 6713 does not.',
      3: 'Too long — 30 working days violates the prompt-response rule.',
    },
    memoryRule: 'R.A. 6713 = 15 WORKING days.',
  },
  {
    id: 'q-gen-2',
    subject: 'geninfo',
    level: 'both',
    topic: '1987 Constitution',
    prompt: 'Which Constitutional Commission is responsible for auditing government funds and expenditures?',
    choices: ['CSC', 'COMELEC', 'COA', 'OMBUDSMAN'],
    correctIndex: 2,
    plainIntro: 'Match each commission with its simple everyday job.',
    steps: [
      'CSC = Civil Service Commission (government employees).',
      'COMELEC = Commission on Elections (voting).',
      'COA = Commission on Audit (checks how government money is spent).',
    ],
    wrongReasons: {
      0: 'CSC handles hiring, exams, and rules for government workers.',
      1: 'COMELEC runs elections.',
      3: 'The Ombudsman investigates graft/corruption complaints, not routine financial audits.',
    },
    memoryRule: 'COA = Audits money.',
  },
  {
    id: 'q-num-4',
    subject: 'numerical',
    level: 'both',
    topic: 'Number Series',
    prompt: 'Find the next number in the pattern: 4, 8, 16, 32, ___',
    choices: ['48', '54', '64', '68'],
    correctIndex: 2,
    plainIntro: 'Check how each number jumps to the next: is it adding the same amount or multiplying?',
    steps: [
      '4 × 2 = 8',
      '8 × 2 = 16',
      '16 × 2 = 32',
      '32 × 2 = 64.',
    ],
    wrongReasons: {
      0: 'That adds 16 instead of doubling.',
      1: 'Does not follow a ×2 pattern.',
      3: 'Random off-by-4 error.',
    },
    memoryRule: 'Always test ×2 right after checking simple addition.',
  },
];

function shuffle<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function PercentBarDemo() {
  const [base, setBase] = useState(800);
  const presets = [240, 500, 800, 1200];
  const rows = [
    { label: '100%', pct: 100, note: 'Full number' },
    { label: '50%', pct: 50, note: 'Cut in half' },
    { label: '10%', pct: 10, note: 'Dot left 1 step' },
    { label: '5%', pct: 5, note: 'Half of 10%' },
    { label: '1%', pct: 1, note: 'Dot left 2 steps' },
  ];
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono uppercase tracking-wide text-slate-500">Interactive Percent Blocks</span>
        <div className="flex gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setBase(p)}
              className={`px-2.5 py-1 text-xs font-mono rounded border ${
                base === p
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-12 items-center gap-2 text-xs">
          <span className="col-span-2 font-mono font-semibold">{r.label}</span>
          <div className="col-span-7">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded overflow-hidden">
              <div className="h-full bg-blue-700 dark:bg-blue-500 transition-all" style={{ width: `${Math.max(r.pct, 3)}%` }} />
            </div>
            <span className="text-[11px] text-slate-500">{r.note}</span>
          </div>
          <span className="col-span-3 text-right font-mono font-bold tabular-nums">{(base * r.pct) / 100}</span>
        </div>
      ))}
    </div>
  );
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function WorkRateDemo() {
  const [ana, setAna] = useState(4);
  const [ben, setBen] = useState(6);
  const total = (ana * ben) / gcd(ana, ben);
  const rateA = total / ana;
  const rateB = total / ben;
  const sum = rateA + rateB;
  const hrs = total / sum;
  const whole = Math.floor(hrs);
  const mins = Math.round((hrs - whole) * 60);

  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 space-y-3">
      <p className="text-xs font-mono uppercase tracking-wide text-slate-500">Interactive Work-Rate Solver</p>
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <label className="block bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-3">
          Ana alone: <strong className="font-mono">{ana} hrs</strong>
          <input type="range" min={2} max={12} value={ana} onChange={(e) => setAna(Number(e.target.value))} className="w-full mt-2 accent-blue-700" />
        </label>
        <label className="block bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-3">
          Ben alone: <strong className="font-mono">{ben} hrs</strong>
          <input type="range" min={2} max={12} value={ben} onChange={(e) => setBen(Number(e.target.value))} className="w-full mt-2 accent-emerald-700" />
        </label>
      </div>
      <div className="font-mono text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded p-3 space-y-1 tabular-nums">
        <p>1. Pretend job = <strong>{total} pages</strong></p>
        <p>2. Ana: {rateA} pages/hr · Ben: {rateB} pages/hr</p>
        <p>3. Together: <strong>{sum} pages/hr</strong></p>
        <p className="pt-1 border-t border-slate-200 dark:border-slate-700">
          Time together: {total} ÷ {sum} = <strong>{whole}h {mins}m</strong>
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');
  const [state, setState] = useState<SavedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  // Practice state
  const [practiceSubject, setPracticeSubject] = useState<SubjectId | 'all'>('all');
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Mock Exam state
  const [mockActive, setMockActive] = useState(false);
  const [mockNumber, setMockNumber] = useState(state.nextMockNumber);
  const [mockItems, setMockItems] = useState<{ q: Question; options: string[]; answerIdx: number }[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});
  const [mockFlags, setMockFlags] = useState<Record<number, boolean>>({});
  const [mockCursor, setMockCursor] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [lastResult, setLastResult] = useState<{
    mockNumber: number;
    level: ExamLevel;
    score: number;
    total: number;
    percent: number;
    passed: boolean;
    items: { q: Question; options: string[]; answerIdx: number; picked?: number }[];
  } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.classList.toggle('dark', state.dark);
  }, [state]);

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

  // Timer for mock exam
  useEffect(() => {
    if (!mockActive) return;
    if (timeLeft <= 0) {
      finishMock();
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [mockActive, timeLeft]);

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => practiceSubject === 'all' || q.subject === practiceSubject);
  }, [practiceSubject]);

  const activeQuestion = filteredQuestions[practiceIdx % Math.max(1, filteredQuestions.length)];

  const startMock = (num: number, level: ExamLevel) => {
    const eligible = QUESTIONS.filter((q) => q.level === 'both' || q.level === level);
    const chosen = shuffle(eligible).slice(0, 10).map((q) => {
      const indices = shuffle([0, 1, 2, 3]);
      return {
        q,
        options: indices.map((i) => q.choices[i]),
        answerIdx: indices.indexOf(q.correctIndex),
      };
    });
    // Proportional CSC pacing (Prof: 190m/170 items, Sub-Prof: 160m/165 items)
    const secsPerItem = level === 'prof' ? Math.round((190 * 60) / 170) : Math.round((160 * 60) / 165);
    setMockNumber(num);
    setMockItems(chosen);
    setMockAnswers({});
    setMockFlags({});
    setMockCursor(0);
    setTimeLeft(chosen.length * secsPerItem);
    setMockActive(true);
    setLastResult(null);
    navigate('/mock');
  };

  const finishMock = () => {
    if (!mockItems.length) return;
    let score = 0;
    const missed: string[] = [];
    const correct: string[] = [];
    const reviewed = mockItems.map((it, idx) => {
      const picked = mockAnswers[idx];
      if (picked === it.answerIdx) {
        score += 1;
        correct.push(it.q.id);
      } else {
        missed.push(it.q.id);
      }
      return { ...it, picked };
    });
    const total = mockItems.length;
    const percent = Math.round((score / total) * 10000) / 100;
    const passed = percent >= 80;
    const attempt: MockAttempt = {
      mockNumber,
      level: state.level,
      score,
      total,
      percent,
      passed,
      date: new Date().toLocaleDateString(),
    };
    setMockActive(false);
    setLastResult({ mockNumber, level: state.level, score, total, percent, passed, items: reviewed });
    setState((prev) => ({
      ...prev,
      nextMockNumber: mockNumber >= 15 ? 1 : mockNumber + 1,
      history: [attempt, ...prev.history].slice(0, 15),
      correctIds: Array.from(new Set([...prev.correctIds, ...correct])),
      missedIds: Array.from(new Set([...prev.missedIds.filter((id) => !correct.includes(id)), ...missed])),
    }));
    navigate('/mock/result');
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const toggleRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      readLessons: prev.readLessons.includes(id)
        ? prev.readLessons.filter((x) => x !== id)
        : [...prev.readLessons, id],
    }));
  };

  const activeLessonId = path.startsWith('/lectures/') ? path.replace('/lectures/', '') : null;
  const activeLesson = activeLessonId ? LECTURES.find((l) => l.id === activeLessonId) : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            CSC Visual Reviewer
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button onClick={() => navigate('/')} className={path === '/' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700'}>Home</button>
            <button onClick={() => navigate('/lectures')} className={path.startsWith('/lectures') ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700'}>Lectures</button>
            <button onClick={() => navigate('/cheat-sheets')} className={path === '/cheat-sheets' ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700'}>Cheat Sheets</button>
            <button onClick={() => navigate('/practice')} className={path.startsWith('/practice') ? 'text-blue-700 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:text-blue-700'}>Practice</button>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setState((prev) => ({ ...prev, dark: !prev.dark }))}
              aria-label="Toggle theme"
              className="p-2 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            >
              {state.dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => startMock(state.nextMockNumber, state.level)}
              className="px-3.5 py-2 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold whitespace-nowrap"
            >
              Start Mock #{state.nextMockNumber}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 pb-24 md:pb-12">
        {/* HOME */}
        {path === '/' && (
          <div className="space-y-10">
            <section className="max-w-3xl space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Philippine Civil Service Exam · Prof & Sub-Prof
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
                Understand every CSC topic in plain English — no shortcuts.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Three separate tools in one clean web reviewer: visual textbook lectures, practice exams with full step-by-step Answer Keys, and 15 randomized timed mock exams targeting the 80.00% passing mark.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => navigate('/lectures')}
                  className="px-5 py-3 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                >
                  Open Reviewer Book
                </button>
                <button
                  onClick={() => navigate('/practice')}
                  className="px-5 py-3 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold hover:border-blue-600"
                >
                  Practice Q&A
                </button>
              </div>
            </section>

            {/* Progress summary */}
            <section className="grid sm:grid-cols-3 gap-4 border-t border-b border-slate-200 dark:border-slate-800 py-6">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums">{state.readLessons.length} / {LECTURES.length}</p>
                <p className="text-xs text-slate-500 mt-1">Core visual lessons read</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums">{state.correctIds.length}</p>
                <p className="text-xs text-slate-500 mt-1">Practice items mastered</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums">
                  {state.history.length ? `${Math.max(...state.history.map((h) => h.percent))}%` : '—'}
                </p>
                <p className="text-xs text-slate-500 mt-1">Best mock exam score (goal: 80%)</p>
              </div>
            </section>

            {/* 3 Pillars */}
            <section className="grid md:grid-cols-3 gap-5">
              {[
                {
                  num: '01',
                  title: 'Lectures (Reviewer Book)',
                  desc: 'Plain-English lessons with visual diagrams and no-calculator math tricks.',
                  action: 'Browse Lectures',
                  to: '/lectures',
                },
                {
                  num: '02',
                  title: 'Practice Exam + Answer Key',
                  desc: 'Untimed questions with step-by-step explanations and why every wrong choice is a trap.',
                  action: 'Start Practice',
                  to: '/practice',
                },
                {
                  num: '03',
                  title: '15 Randomized Mock Exams',
                  desc: 'Timed exam simulator that shuffles items & choices and auto-advances after completion.',
                  action: `Take Mock #${state.nextMockNumber}`,
                  to: '/mock',
                },
              ].map((card) => (
                <div key={card.num} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-blue-700 dark:text-blue-400">{card.num}</p>
                    <h2 className="font-display text-xl font-semibold mt-1">{card.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{card.desc}</p>
                  </div>
                  <button onClick={() => navigate(card.to)} className="text-left text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline">
                    {card.action} →
                  </button>
                </div>
              ))}
            </section>
          </div>
        )}

        {/* LECTURES LIST */}
        {path === '/lectures' && (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">Part 1 · Reviewer Book</p>
              <h1 className="font-display text-3xl font-bold mt-1">Visual Lectures</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Pick any lesson below. Every lesson opens on its own clean URL ready for AdSense Offerwall metering.</p>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-900">
              {LECTURES.map((lesson) => {
                const done = state.readLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => navigate(`/lectures/${lesson.id}`)}
                    className="w-full text-left p-4 sm:p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-xs text-slate-500">
                        {lesson.code} · {lesson.subject} · {lesson.level} · {lesson.readMinutes} min read
                      </p>
                      <h2 className="font-semibold text-base mt-1 text-slate-900 dark:text-white">{lesson.title}</h2>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SINGLE LECTURE READER */}
        {activeLesson && (
          <article className="max-w-3xl space-y-6">
            <button onClick={() => navigate('/lectures')} className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-700">
              <ChevronLeft className="w-4 h-4" /> Back to Table of Contents
            </button>
            <header className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-5">
              <p className="font-mono text-xs text-blue-700 dark:text-blue-400">
                Lesson {activeLesson.code} · {activeLesson.subject} · {activeLesson.level} · {activeLesson.readMinutes} min read
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold">{activeLesson.title}</h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-1">{activeLesson.intro}</p>
            </header>

            {activeLesson.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <h2 className="font-display text-xl font-semibold">{sec.heading}</h2>
                {sec.body.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">{p}</p>
                ))}
                {sec.diagram && (
                  <pre className="rounded bg-slate-100 dark:bg-slate-800 p-4 overflow-x-auto font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-100">
                    {sec.diagram}
                  </pre>
                )}
                {sec.interactive === 'percent-bar' && <PercentBarDemo />}
                {sec.interactive === 'work-rate' && <WorkRateDemo />}
              </section>
            ))}

            <div className="rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/30 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300">Memory Rule</p>
              <p className="text-sm sm:text-base font-semibold mt-1 text-slate-900 dark:text-white">{activeLesson.rule}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => toggleRead(activeLesson.id)}
                className={`px-4 py-2.5 rounded-md text-sm font-semibold border ${
                  state.readLessons.includes(activeLesson.id)
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
                }`}
              >
                {state.readLessons.includes(activeLesson.id) ? 'Completed' : 'Mark Lesson as Read'}
              </button>
              {activeLesson.practiceSubject && (
                <button
                  onClick={() => {
                    setPracticeSubject(activeLesson.practiceSubject!);
                    setPracticeIdx(0);
                    setSelectedChoice(null);
                    setRevealed(false);
                    navigate('/practice');
                  }}
                  className="px-4 py-2.5 rounded-md border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-blue-600"
                >
                  Practice This Topic →
                </button>
              )}
            </div>
          </article>
        )}

        {/* CHEAT SHEETS */}
        {path === '/cheat-sheets' && (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">Appendix</p>
              <h1 className="font-display text-3xl font-bold mt-1">Quick-Review Cheat Sheets</h1>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {CHEAT_SHEETS.map((sheet) => (
                <div key={sheet.title} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                  <h2 className="font-display text-xl font-semibold">{sheet.title}</h2>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                    {sheet.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRACTICE EXAM */}
        {path.startsWith('/practice') && activeQuestion && (
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">Part 2 · Untimed Practice + Answer Key</p>
              <h1 className="font-display text-3xl font-bold mt-1">Practice Exam</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['all', 'numerical', 'english', 'filipino', 'analytical', 'clerical', 'geninfo'] as const).map((sub) => (
                <button
                  key={sub}
                  onClick={() => {
                    setPracticeSubject(sub);
                    setPracticeIdx(0);
                    setSelectedChoice(null);
                    setRevealed(false);
                  }}
                  className={`px-3 py-1.5 rounded border text-xs font-semibold ${
                    practiceSubject === sub
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {sub === 'all' ? 'All Subjects' : SUBJECT_LABELS[sub]}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>{SUBJECT_LABELS[activeQuestion.subject]} · {activeQuestion.topic}</span>
                <span>Item {(practiceIdx % filteredQuestions.length) + 1} / {filteredQuestions.length}</span>
              </div>
              <p className="text-base sm:text-lg font-semibold leading-relaxed">{activeQuestion.prompt}</p>

              <div className="space-y-2.5">
                {activeQuestion.choices.map((choice, idx) => {
                  const picked = selectedChoice === idx;
                  const isCorrect = idx === activeQuestion.correctIndex;
                  let style = 'border-slate-200 dark:border-slate-700 hover:border-blue-500';
                  if (revealed) {
                    if (isCorrect) style = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40';
                    else if (picked) style = 'border-rose-600 bg-rose-50 dark:bg-rose-950/40';
                  } else if (picked) {
                    style = 'border-blue-700 bg-blue-50 dark:bg-blue-950/40';
                  }
                  return (
                    <button
                      key={idx}
                      disabled={revealed}
                      onClick={() => setSelectedChoice(idx)}
                      className={`w-full text-left p-3.5 rounded-md border flex items-start gap-3 transition-colors ${style}`}
                    >
                      <span className="font-mono font-bold text-sm">{String.fromCharCode(65 + idx)}.</span>
                      <span className="text-sm sm:text-base">{choice}</span>
                    </button>
                  );
                })}
              </div>

              {!revealed ? (
                <button
                  disabled={selectedChoice === null}
                  onClick={() => {
                    if (selectedChoice === null) return;
                    const ok = selectedChoice === activeQuestion.correctIndex;
                    setRevealed(true);
                    setState((prev) => ({
                      ...prev,
                      correctIds: ok ? Array.from(new Set([...prev.correctIds, activeQuestion.id])) : prev.correctIds,
                      missedIds: ok
                        ? prev.missedIds.filter((id) => id !== activeQuestion.id)
                        : Array.from(new Set([...prev.missedIds, activeQuestion.id])),
                    }));
                  }}
                  className="px-5 py-2.5 rounded-md bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white text-sm font-semibold"
                >
                  Check Answer & Explanation
                </button>
              ) : (
                <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-5">
                  <div className="flex items-center gap-2 font-semibold">
                    {selectedChoice === activeQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="text-emerald-700 dark:text-emerald-400">Correct! Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-rose-600" />
                        <span className="text-rose-700 dark:text-rose-400">Correct Answer is {String.fromCharCode(65 + activeQuestion.correctIndex)}.</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeQuestion.plainIntro}</p>
                  <div className="space-y-1.5 text-sm">
                    <p className="font-semibold">Step-by-step solution:</p>
                    <ol className="list-decimal pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                      {activeQuestion.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">Why the other choices are traps:</p>
                    {Object.entries(activeQuestion.wrongReasons).map(([i, reason]) => (
                      <p key={i}>
                        <strong className="font-mono">{String.fromCharCode(65 + Number(i))}:</strong> {reason}
                      </p>
                    ))}
                  </div>
                  <div className="rounded bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 p-3 text-sm">
                    <strong>Memory rule:</strong> {activeQuestion.memoryRule}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setPracticeIdx((i) => (i + 1) % filteredQuestions.length);
                        setSelectedChoice(null);
                        setRevealed(false);
                      }}
                      className="px-4 py-2 rounded-md bg-blue-700 text-white text-sm font-semibold"
                    >
                      Next Question →
                    </button>
                    {activeQuestion.lessonId && (
                      <button
                        onClick={() => navigate(`/lectures/${activeQuestion.lessonId}`)}
                        className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-sm font-semibold"
                      >
                        Read Related Lecture
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MOCK SETUP / ACTIVE EXAM */}
        {path === '/mock' && !mockActive && (
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400">Part 3 · Timed Simulator</p>
              <h1 className="font-display text-3xl font-bold mt-1">15 Randomized Mock CSC Exams</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Shuffles both question order and A/B/C/D choices. After finishing one mock, it automatically moves to the next randomized mock slot.
              </p>
            </div>
            <div className="flex gap-2">
              {(['prof', 'subprof'] as const).map((lv) => (
                <button
                  key={lv}
                  onClick={() => setState((prev) => ({ ...prev, level: lv }))}
                  className={`px-4 py-2 rounded border text-sm font-semibold ${
                    state.level === lv ? 'bg-blue-700 text-white border-blue-700' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {lv === 'prof' ? 'Professional (3h 10m pace)' : 'Sub-Professional (2h 40m pace)'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => startMock(n, state.level)}
                  className={`p-3 rounded-md border text-sm font-mono font-semibold ${
                    n === state.nextMockNumber
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-600'
                  }`}
                >
                  Mock #{n}
                </button>
              ))}
            </div>
            {state.history.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h2 className="font-semibold text-sm">Recent Attempts</h2>
                {state.history.slice(0, 5).map((h, i) => (
                  <div key={i} className="flex items-center justify-between text-xs sm:text-sm py-2 border-b border-slate-100 dark:border-slate-800">
                    <span>Mock #{h.mockNumber} · {h.level === 'prof' ? 'Prof' : 'Sub-Prof'} · {h.date}</span>
                    <span className={`font-mono font-bold ${h.passed ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                      {h.score}/{h.total} ({h.percent}%) · {h.passed ? 'PASS' : 'REVIEW'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {path === '/mock' && mockActive && mockItems[mockCursor] && (
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="text-sm font-semibold">Mock #{mockNumber} · Item {mockCursor + 1}/{mockItems.length}</div>
              <div className="inline-flex items-center gap-1.5 font-mono font-bold text-base tabular-nums text-blue-700 dark:text-blue-400">
                <Clock className="w-4 h-4" /> {formatTimer(timeLeft)}
              </div>
              <button onClick={finishMock} className="px-3.5 py-1.5 rounded bg-emerald-700 text-white text-xs font-semibold">
                Submit Exam
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <p className="text-base sm:text-lg font-semibold">{mockItems[mockCursor].q.prompt}</p>
              <div className="space-y-2.5">
                {mockItems[mockCursor].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMockAnswers((prev) => ({ ...prev, [mockCursor]: idx }))}
                    className={`w-full text-left p-3.5 rounded-md border flex gap-3 ${
                      mockAnswers[mockCursor] === idx
                        ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-500'
                    }`}
                  >
                    <span className="font-mono font-bold">{String.fromCharCode(65 + idx)}.</span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => setMockFlags((prev) => ({ ...prev, [mockCursor]: !prev[mockCursor] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400"
                >
                  <Flag className="w-4 h-4" /> {mockFlags[mockCursor] ? 'Unflag' : 'Flag for Review'}
                </button>
                <div className="flex gap-2">
                  <button disabled={mockCursor === 0} onClick={() => setMockCursor((c) => c - 1)} className="px-3.5 py-2 rounded border text-sm disabled:opacity-40">
                    Prev
                  </button>
                  <button disabled={mockCursor === mockItems.length - 1} onClick={() => setMockCursor((c) => c + 1)} className="px-3.5 py-2 rounded bg-blue-700 text-white text-sm disabled:opacity-40">
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Answer grid */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {mockItems.map((_, idx) => {
                const answered = mockAnswers[idx] !== undefined;
                const flagged = !!mockFlags[idx];
                return (
                  <button
                    key={idx}
                    onClick={() => setMockCursor(idx)}
                    className={`h-10 rounded border font-mono text-xs font-bold ${
                      idx === mockCursor
                        ? 'ring-2 ring-blue-700'
                        : ''
                    } ${
                      flagged
                        ? 'bg-amber-100 border-amber-500 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                        : answered
                        ? 'bg-blue-700 border-blue-700 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MOCK RESULT */}
        {path === '/mock/result' && lastResult && (
          <div className="max-w-3xl space-y-6">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center space-y-3">
              <Trophy className={`w-10 h-10 mx-auto ${lastResult.passed ? 'text-emerald-600' : 'text-amber-600'}`} />
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Mock #{lastResult.mockNumber} Result</p>
              <h1 className="font-display text-4xl font-bold tabular-nums">{lastResult.percent}%</h1>
              <p className="text-sm font-semibold">
                {lastResult.score} / {lastResult.total} correct · {lastResult.passed ? 'PASSED (80%+ target met)' : 'Below 80.00% target — review below'}
              </p>
              <button
                onClick={() => startMock(state.nextMockNumber, state.level)}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-blue-700 text-white text-sm font-semibold"
              >
                <RotateCcw className="w-4 h-4" /> Take Next Randomized Mock (#{state.nextMockNumber})
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">Answer Key Review</h2>
              {lastResult.items.map((it, idx) => {
                const ok = it.picked === it.answerIdx;
                return (
                  <div key={idx} className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
                    <p className="text-xs font-mono font-bold">
                      Item {idx + 1} · {ok ? 'CORRECT' : 'MISSED'} · Correct Answer: {String.fromCharCode(65 + it.answerIdx)}
                    </p>
                    <p className="text-sm font-semibold">{it.q.prompt}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{it.q.plainIntro}</p>
                    <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Rule: {it.q.memoryRule}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* INFO / LEGAL PAGES (Exclude in AdSense Offerwall) */}
        {['/about', '/privacy', '/terms', '/disclaimer'].includes(path) && (
          <article className="max-w-3xl space-y-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            {path === '/about' && (
              <>
                <h1 className="font-display text-3xl font-bold">About CSC Visual Reviewer</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  CSC Visual Reviewer is a free, independent study website built to explain Philippine Civil Service Exam (Professional and Sub-Professional) concepts in simple, plain English with visual diagrams, step-by-step practice Answer Keys, and 15 randomized timed mock exams.
                </p>
              </>
            )}
            {path === '/privacy' && (
              <>
                <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Your reading progress, quiz history, and mock scores are stored locally in your browser via localStorage — we do not require accounts or store personal exam records on a server.
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  When advertising is enabled (such as Google AdSense / Offerwall), third-party vendors including Google may use cookies to serve ads based on your visits. We respect the Philippine Data Privacy Act of 2012 (R.A. 10173).
                </p>
              </>
            )}
            {path === '/terms' && (
              <>
                <h1 className="font-display text-3xl font-bold">Terms of Use</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  All lectures, diagrams, and practice questions are provided for personal, non-commercial study use. Using this reviewer does not guarantee passing any official government examination.
                </p>
              </>
            )}
            {path === '/disclaimer' && (
              <>
                <h1 className="font-display text-3xl font-bold">Disclaimer</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  CSC Visual Reviewer is an independent educational resource and is NOT affiliated with, endorsed by, or connected to the Civil Service Commission (CSC) of the Philippines. Always verify official schedules, fees, and exam policies at csc.gov.ph.
                </p>
              </>
            )}
            <p className="text-xs font-mono text-slate-400 pt-2">
              AdSense status: {ADSENSE_CONFIG.enabled ? 'Active' : 'Preview / Pre-approval'}
            </p>
          </article>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 px-4 mb-16 md:mb-0">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>CSC Visual Reviewer · Independent study guide (not affiliated with CSC).</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigate('/about')} className="hover:text-blue-700">About</button>
            <button onClick={() => navigate('/privacy')} className="hover:text-blue-700">Privacy Policy</button>
            <button onClick={() => navigate('/terms')} className="hover:text-blue-700">Terms</button>
            <button onClick={() => navigate('/disclaimer')} className="hover:text-blue-700">Disclaimer</button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-4 h-16">
        {[
          { label: 'Home', icon: Home, to: '/' },
          { label: 'Lectures', icon: BookOpen, to: '/lectures' },
          { label: 'Practice', icon: ClipboardCheck, to: '/practice' },
          { label: 'Mocks', icon: FileText, to: '/mock' },
        ].map(({ label, icon: Icon, to }) => {
          const active = to === '/' ? path === '/' : path.startsWith(to);
          return (
            <button
              key={to}
              onClick={() => navigate(to)}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
                active ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500'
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
