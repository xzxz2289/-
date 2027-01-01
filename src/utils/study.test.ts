import test from 'node:test';
import assert from 'node:assert/strict';
import type { ExamQuestion, UserStudyState } from '../types';
import {
  collectAllErrata,
  computeProgressStats,
  filterQuestions,
  pickRandomTicket,
} from './study';

const SAMPLE_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    topicId: 'numbers-bounds',
    title: 'Критерий различия действительных чисел',
    kind: 'proof',
    textbookRef: 'Теорема 1.1, стр. 6–7',
    errata: [
      {
        id: 'e1',
        location: 'Стр. 7, Зам. 1.3',
        severity: 'error',
        text: 'Слабый знак.',
        correction: 'Строгий знак <.',
      },
    ],
  },
  {
    id: 2,
    topicId: 'numbers-bounds',
    title: 'Теорема о плотности множества действительных чисел',
    kind: 'proof',
    textbookRef: 'Теорема 1.2, стр. 8',
  },
  {
    id: 58,
    topicId: 'function-analysis',
    title: 'Определение и геометрический смысл выпуклой функции',
    kind: 'explanation',
    textbookRef: 'Опр. 30.1, стр. 127–128',
  },
];

test('filterQuestions filters by search text including yo/e normalization', () => {
  const empty: UserStudyState = { status: {}, bookmarks: {} };
  const byTitle = filterQuestions(SAMPLE_QUESTIONS, 'плотн', 'all', empty);
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, 2);

  const byId = filterQuestions(SAMPLE_QUESTIONS, '58', 'all', empty);
  assert.equal(byId.length, 1);
  assert.equal(byId[0].id, 58);

  const byErrata = filterQuestions(SAMPLE_QUESTIONS, 'строгий', 'all', empty);
  assert.equal(byErrata.length, 1);
  assert.equal(byErrata[0].id, 1);
});

test('filterQuestions filters by bookmarks, errata, unlearned, and proofs', () => {
  const state: UserStudyState = {
    status: { 1: 'mastered', 2: 'learning' },
    bookmarks: { 58: true },
  };
  assert.deepEqual(
    filterQuestions(SAMPLE_QUESTIONS, '', 'bookmarks', state).map((q) => q.id),
    [58]
  );
  assert.deepEqual(
    filterQuestions(SAMPLE_QUESTIONS, '', 'errata', state).map((q) => q.id),
    [1]
  );
  assert.deepEqual(
    filterQuestions(SAMPLE_QUESTIONS, '', 'unlearned', state).map((q) => q.id),
    [2, 58]
  );
  assert.deepEqual(
    filterQuestions(SAMPLE_QUESTIONS, '', 'proofs', state).map((q) => q.id),
    [1, 2]
  );
});

test('computeProgressStats calculates counts and percentages accurately', () => {
  const state: UserStudyState = {
    status: { 1: 'mastered', 2: 'learning' },
    bookmarks: { 1: true, 58: true },
  };
  const stats = computeProgressStats(SAMPLE_QUESTIONS, state);
  assert.equal(stats.total, 3);
  assert.equal(stats.mastered, 1);
  assert.equal(stats.learning, 1);
  assert.equal(stats.unlearned, 1);
  assert.equal(stats.bookmarked, 2);
  assert.equal(stats.percentMastered, 33);
});

test('collectAllErrata flattens textbook errata with question metadata', () => {
  const errata = collectAllErrata(SAMPLE_QUESTIONS);
  assert.equal(errata.length, 1);
  assert.equal(errata[0].questionId, 1);
  assert.equal(errata[0].erratum.id, 'e1');
});

test('pickRandomTicket picks one question from each half deterministically', () => {
  const ticket = pickRandomTicket(SAMPLE_QUESTIONS, 2, () => 0);
  assert.equal(ticket.length, 2);
  assert.equal(ticket[0].id, 1);
  assert.equal(ticket[1].id, 58);

  const sixtyNine = Array.from({ length: 69 }, (_, i) => ({
    ...SAMPLE_QUESTIONS[0],
    id: i + 1,
    errata: undefined,
  }));
  const firstPick = pickRandomTicket(sixtyNine, 2, () => 0);
  assert.equal(firstPick[0].id, 1);
  assert.equal(firstPick[1].id, 36);

  const lastPick = pickRandomTicket(sixtyNine, 2, () => 0.9999);
  assert.equal(lastPick[0].id, 35);
  assert.equal(lastPick[1].id, 69);
});
