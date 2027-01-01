import type { ExamQuestion } from '../types';
import { LEVAKOV2014_PART_1 } from './levakov2014-part1';
import { LEVAKOV2014_PART_2 } from './levakov2014-part2';

export const LEVAKOV2014_QUESTIONS: ExamQuestion[] = [
  ...LEVAKOV2014_PART_1,
  ...LEVAKOV2014_PART_2,
].sort((a, b) => a.id - b.id);
