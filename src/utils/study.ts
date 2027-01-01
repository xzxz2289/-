import type {
  ErratumEntry,
  ExamQuestion,
  ProgressStats,
  SidebarFilter,
  UserStudyState,
} from '../types';

export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase().replace(/ё/g, 'е');
}

export function filterQuestions(
  questions: ExamQuestion[],
  search: string,
  filter: SidebarFilter,
  state: UserStudyState
): ExamQuestion[] {
  const q = normalizeQuery(search);
  return questions.filter((item) => {
    if (filter === 'bookmarks' && !state.bookmarks[item.id]) return false;
    if (filter === 'errata' && (!item.errata || item.errata.length === 0)) return false;
    if (filter === 'unlearned' && state.status[item.id] === 'mastered') return false;
    if (filter === 'proofs' && item.kind === 'explanation') return false;

    if (!q) return true;
    const haystack = normalizeQuery(
      [
        String(item.id),
        item.title,
        item.textbookRef,
        item.statement ?? '',
        item.explanation ?? '',
        ...(item.errata?.map((e) => `${e.location} ${e.text} ${e.correction}`) ?? []),
      ].join(' ')
    );
    return haystack.includes(q);
  });
}

export function computeProgressStats(
  questions: ExamQuestion[],
  state: UserStudyState
): ProgressStats {
  const total = questions.length;
  let mastered = 0;
  let learning = 0;
  let bookmarked = 0;

  for (const item of questions) {
    const s = state.status[item.id] ?? 'none';
    if (s === 'mastered') mastered += 1;
    else if (s === 'learning') learning += 1;
    if (state.bookmarks[item.id]) bookmarked += 1;
  }

  const unlearned = Math.max(0, total - mastered - learning);
  const percentMastered = total > 0 ? Math.round((mastered / total) * 100) : 0;

  return {
    total,
    mastered,
    learning,
    unlearned,
    bookmarked,
    percentMastered,
  };
}

export function collectAllErrata(questions: ExamQuestion[]): ErratumEntry[] {
  const entries: ErratumEntry[] = [];
  for (const q of questions) {
    if (!q.errata || q.errata.length === 0) continue;
    for (const erratum of q.errata) {
      entries.push({
        questionId: q.id,
        questionTitle: q.title,
        textbookRef: q.textbookRef,
        erratum,
      });
    }
  }
  return entries;
}

export function pickRandomTicket(
  questions: ExamQuestion[],
  count = 2,
  rng: () => number = Math.random
): ExamQuestion[] {
  if (questions.length <= count) return [...questions];

  if (count === 2) {
    const mid = Math.ceil(questions.length / 2);
    const firstHalf = questions.slice(0, mid);
    const secondHalf = questions.slice(mid);
    if (firstHalf.length > 0 && secondHalf.length > 0) {
      const i = Math.floor(rng() * firstHalf.length);
      const j = Math.floor(rng() * secondHalf.length);
      return [firstHalf[i], secondHalf[j]];
    }
  }

  const pool = [...questions];
  const result: ExamQuestion[] = [];
  while (result.length < count && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    result.push(pool.splice(idx, 1)[0]);
  }
  return result;
}

export function getErratumSeverityLabel(severity: 'error' | 'typo' | 'omission'): string {
  switch (severity) {
    case 'error':
      return 'Ошибка / неточность';
    case 'typo':
      return 'Опечатка';
    case 'omission':
      return 'Пропуск / нет в учебнике';
  }
}

export function getQuestionKindLabel(kind: ExamQuestion['kind']): string {
  switch (kind) {
    case 'proof':
      return 'Доказательство';
    case 'mixed':
      return 'Теория и доказательство';
    case 'explanation':
      return 'Объяснение и теория';
  }
}
