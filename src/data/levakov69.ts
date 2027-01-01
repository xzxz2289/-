import type { ExamQuestion } from '../types';
import { LEVAKOV69_PART_1 } from './levakov69-part1';
import { LEVAKOV69_PART_2 } from './levakov69-part2';

export const LEVAKOV69_QUESTIONS: ExamQuestion[] = [
  ...LEVAKOV69_PART_1,
  ...LEVAKOV69_PART_2,
].sort((a, b) => a.id - b.id);
