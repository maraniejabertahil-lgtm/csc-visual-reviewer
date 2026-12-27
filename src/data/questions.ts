import { Question } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { QUESTIONS_EXTRA_1 } from './questionsExtra1';
import { QUESTIONS_EXTRA_2 } from './questionsExtra2';
import { QUESTIONS_EXTRA_3 } from './questionsExtra3';
import { QUESTIONS_EXTRA_4 } from './questionsExtra4';
import { QUESTIONS_EXTRA_5 } from './questionsExtra5';
import { QUESTIONS_EXTRA_6 } from './questionsExtra6';
import { QUESTIONS_EXTRA_7 } from './questionsExtra7';

export const QUESTION_BANK: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_EXTRA_1,
  ...QUESTIONS_EXTRA_2,
  ...QUESTIONS_EXTRA_3,
  ...QUESTIONS_EXTRA_4,
  ...QUESTIONS_EXTRA_5,
  ...QUESTIONS_EXTRA_6,
  ...QUESTIONS_EXTRA_7,
];
