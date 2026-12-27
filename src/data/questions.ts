import { Question } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const QUESTION_BANK: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];
