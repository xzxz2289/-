import type { ExamQuestion } from '../types';
import { QUESTIONS_PART_1 } from './questions-part1';
import { QUESTIONS_PART_2 } from './questions-part2';
import { QUESTIONS_PART_3 } from './questions-part3';
import { QUESTIONS_PART_4 } from './questions-part4';

export const ALL_QUESTIONS: ExamQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
].sort((a, b) => a.id - b.id);
