import { useEffect, useState, useCallback } from 'react';
import { MockAttempt, StudyState } from '../types';

const STORAGE_KEY = 'csc_visual_reviewer_state_v1';

function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function yesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const DEFAULT_STATE: StudyState = {
  readLessons: [],
  bookmarkedLessons: [],
  bookmarkedQuestions: [],
  missedQuestions: [],
  answeredCorrect: [],
  seenMockQuestions: [],
  mockHistory: [],
  nextMockNumber: 1,
  streakDays: 0,
  lastStudyDate: '',
  preferredLevel: 'prof',
  theme: 'light',
};

function loadInitialState(): StudyState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      readLessons: Array.isArray(parsed.readLessons) ? parsed.readLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      bookmarkedQuestions: Array.isArray(parsed.bookmarkedQuestions) ? parsed.bookmarkedQuestions : [],
      missedQuestions: Array.isArray(parsed.missedQuestions) ? parsed.missedQuestions : [],
      answeredCorrect: Array.isArray(parsed.answeredCorrect) ? parsed.answeredCorrect : [],
      seenMockQuestions: Array.isArray(parsed.seenMockQuestions) ? parsed.seenMockQuestions : [],
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function bumpStreak(prev: StudyState): Pick<StudyState, 'streakDays' | 'lastStudyDate'> {
  const today = todayISO();
  if (prev.lastStudyDate === today) {
    return { streakDays: Math.max(1, prev.streakDays), lastStudyDate: today };
  }
  if (prev.lastStudyDate === yesterdayISO()) {
    return { streakDays: prev.streakDays + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

export function useAppState() {
  const [state, setState] = useState<StudyState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully.
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setPreferredLevel = useCallback((preferredLevel: 'prof' | 'subprof') => {
    setState((prev) => ({ ...prev, preferredLevel }));
  }, []);

  const toggleLessonRead = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.readLessons.includes(lessonId);
      const readLessons = exists
        ? prev.readLessons.filter((id) => id !== lessonId)
        : [...prev.readLessons, lessonId];
      const streak = exists ? {} : bumpStreak(prev);
      return { ...prev, readLessons, ...streak };
    });
  }, []);

  const toggleLessonBookmark = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId],
      };
    });
  }, []);

  const toggleQuestionBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedQuestions.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestions: exists
          ? prev.bookmarkedQuestions.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestions, questionId],
      };
    });
  }, []);

  const recordPracticeAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setState((prev) => {
      const streak = bumpStreak(prev);
      if (isCorrect) {
        return {
          ...prev,
          ...streak,
          answeredCorrect: Array.from(new Set([...prev.answeredCorrect, questionId])),
          missedQuestions: prev.missedQuestions.filter((id) => id !== questionId),
        };
      }
      return {
        ...prev,
        ...streak,
        missedQuestions: Array.from(new Set([...prev.missedQuestions, questionId])),
      };
    });
  }, []);

  const recordMockAttempt = useCallback((attempt: MockAttempt, usedQuestionIds: string[], missedIds: string[], correctIds: string[]) => {
    setState((prev) => {
      const streak = bumpStreak(prev);
      const nextNum = attempt.mockNumber >= 15 ? 1 : attempt.mockNumber + 1;
      const mergedMissed = Array.from(
        new Set([...prev.missedQuestions.filter((id) => !correctIds.includes(id)), ...missedIds])
      );
      const mergedCorrect = Array.from(new Set([...prev.answeredCorrect, ...correctIds]));
      const mergedSeen = Array.from(new Set([...prev.seenMockQuestions, ...usedQuestionIds]));
      return {
        ...prev,
        ...streak,
        mockHistory: [attempt, ...prev.mockHistory].slice(0, 30),
        nextMockNumber: nextNum,
        missedQuestions: mergedMissed,
        answeredCorrect: mergedCorrect,
        seenMockQuestions: mergedSeen.length > 32 ? usedQuestionIds : mergedSeen,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      preferredLevel: prev.preferredLevel,
    }));
  }, []);

  return {
    state,
    toggleTheme,
    setPreferredLevel,
    toggleLessonRead,
    toggleLessonBookmark,
    toggleQuestionBookmark,
    recordPracticeAnswer,
    recordMockAttempt,
    resetProgress,
  };
}
