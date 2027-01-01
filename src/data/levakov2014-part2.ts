import type { ExamQuestion } from '../types';
import { LEVAKOV2014_PART_2A } from './levakov2014-part2a';
import { LEVAKOV2014_PART_2B } from './levakov2014-part2b';
import { LEVAKOV2014_PART_2C } from './levakov2014-part2c';
import { LEVAKOV2014_PART_2D } from './levakov2014-part2d';

export const LEVAKOV2014_PART_2: ExamQuestion[] = [
  ...LEVAKOV2014_PART_2A,
  ...LEVAKOV2014_PART_2B,
  ...LEVAKOV2014_PART_2C,
  ...LEVAKOV2014_PART_2D,
];
