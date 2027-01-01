import type { ExamQuestion, TextbookErratum, TopicId } from '../types';
import { ALL_QUESTIONS } from './questions';

const QUESTION_MAP = new Map<number, ExamQuestion>(ALL_QUESTIONS.map((q) => [q.id, q]));

export function getBaseQ(id: number): ExamQuestion {
  const q = QUESTION_MAP.get(id);
  if (!q) {
    throw new Error(`Missing base question id=${id}`);
  }
  return q;
}

export function cloneQ(
  id: number,
  topicId: TopicId,
  title: string,
  baseId: number,
  overrides: Partial<ExamQuestion> = {}
): ExamQuestion {
  const base = getBaseQ(baseId);
  return {
    ...base,
    id,
    topicId,
    title,
    errata: base.errata ? [...base.errata] : undefined,
    ...overrides,
  };
}

function joinParts(parts: Array<{ label: string; text?: string }>): string | undefined {
  const nonEmpty = parts.filter((p) => p.text && p.text.trim().length > 0);
  if (nonEmpty.length === 0) return undefined;
  if (nonEmpty.length === 1) return nonEmpty[0].text;
  return nonEmpty.map((p) => `**${p.label}**\n\n${p.text!.trim()}`).join('\n\n');
}

function dedupeErrata(lists: Array<TextbookErratum[] | undefined>): TextbookErratum[] | undefined {
  const seen = new Set<string>();
  const out: TextbookErratum[] = [];
  for (const list of lists) {
    if (!list) continue;
    for (const e of list) {
      if (seen.has(e.id)) continue;
      seen.add(e.id);
      out.push(e);
    }
  }
  return out.length > 0 ? out : undefined;
}

export function combineQuestions(
  id: number,
  topicId: TopicId,
  title: string,
  textbookRef: string,
  kind: ExamQuestion['kind'],
  items: Array<{ label: string; baseId: number }>,
  extraErrata?: TextbookErratum[]
): ExamQuestion {
  const bases = items.map((item) => ({ label: item.label, q: getBaseQ(item.baseId) }));
  return {
    id,
    topicId,
    title,
    kind,
    textbookRef,
    statement: joinParts(bases.map((b) => ({ label: b.label, text: b.q.statement }))),
    shortProof: joinParts(bases.map((b) => ({ label: b.label, text: b.q.shortProof }))),
    fullProof: joinParts(bases.map((b) => ({ label: b.label, text: b.q.fullProof }))),
    explanation: joinParts(bases.map((b) => ({ label: b.label, text: b.q.explanation }))),
    extraNote: joinParts(bases.map((b) => ({ label: b.label, text: b.q.extraNote }))),
    errata: dedupeErrata([...bases.map((b) => b.q.errata), extraErrata]),
  };
}
