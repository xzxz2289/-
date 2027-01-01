import type { ExamQuestion } from '../types';
import { LEVAKOV2014_PART_1A } from './levakov2014-part1a';
import { LEVAKOV2014_PART_1B } from './levakov2014-part1b';

export const LEVAKOV2014_PART_1: ExamQuestion[] = [
  ...LEVAKOV2014_PART_1A,
  ...LEVAKOV2014_PART_1B,
];
