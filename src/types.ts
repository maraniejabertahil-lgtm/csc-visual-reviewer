export type AppView = 'home' | 'lectures' | 'practice' | 'mock' | 'about' | 'privacy' | 'terms' | 'disclaimer';

export type ExamLevel = 'all' | 'prof' | 'subprof';

export type SubjectId =
  | 'numerical'
  | 'english'
  | 'filipino'
  | 'analytical'
  | 'clerical'
  | 'geninfo';

export type DiagramKind =
  | 'percent-bar'
  | 'fraction-pizza'
  | 'work-rate'
  | 'venn-logic'
  | 'working-days-calendar'
  | 'neighbor-rule';

export interface LessonMeta {
  id: string;
  code: string;
  title: string;
  readMinutes: number;
  level: 'both' | 'prof' | 'subprof';
  subject: SubjectId | 'general';
  isFullLesson: boolean;
  isFreeSample?: boolean;
}

export interface ChapterMeta {
  number: number;
  title: string;
  level: 'both' | 'prof' | 'subprof';
  subject: SubjectId | 'general';
  lessons: LessonMeta[];
}

export interface BookPart {
  number: number;
  title: string;
  subtitle: string;
  levelLabel: string;
  chapters: ChapterMeta[];
}

export interface LectureSection {
  heading: string;
  paragraphs: string[];
  diagram?: string;
  diagramLabel?: string;
  interactiveDiagram?: DiagramKind;
  bullets?: string[];
  tone?: 'default' | 'tip' | 'trap' | 'check';
}

export interface FullLecture {
  id: string;
  code: string;
  title: string;
  subjectLabel: string;
  subject: SubjectId | 'general';
  readMinutes: number;
  level: 'both' | 'prof' | 'subprof';
  preview: string;
  sections: LectureSection[];
  cheatBox: {
    title: string;
    lines: string[];
  };
  practiceSubject?: SubjectId;
}

export interface CheatSheet {
  id: string;
  title: string;
  subtitle: string;
  level: 'both' | 'prof' | 'subprof';
  groups: {
    heading: string;
    items: string[];
  }[];
}

export interface Question {
  id: string;
  subject: SubjectId;
  level: 'both' | 'prof' | 'subprof';
  topic: string;
  relatedLessonId?: string;
  prompt: string;
  passage?: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTitle: string;
  plainIntro: string;
  visualDiagram?: string;
  diagramCaption?: string;
  steps: {
    label: string;
    detail: string;
  }[];
  wrongChoices: {
    choiceIndex: number;
    reason: string;
  }[];
  memoryRule: string;
}

export interface MockAttempt {
  id: string;
  mockNumber: number;
  level: 'prof' | 'subprof';
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  timeUsedSeconds: number;
  completedAt: string;
  subjectBreakdown: Record<string, { correct: number; total: number }>;
}

export interface StudyState {
  readLessons: string[];
  bookmarkedLessons: string[];
  bookmarkedQuestions: string[];
  missedQuestions: string[];
  answeredCorrect: string[];
  seenMockQuestions: string[];
  mockHistory: MockAttempt[];
  nextMockNumber: number;
  streakDays: number;
  lastStudyDate: string;
  preferredLevel: 'prof' | 'subprof';
  theme: 'light' | 'dark';
}
