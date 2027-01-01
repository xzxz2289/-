export type TopicId =
  | 'numbers-bounds'
  | 'sequences'
  | 'limits-continuity'
  | 'remarkable-global'
  | 'derivatives'
  | 'diff-theorems-taylor'
  | 'function-analysis'
  | 'indefinite-integral'
  | 'riemann-integral'
  | 'darboux-geometry';

export type QuestionKind = 'proof' | 'explanation' | 'mixed';

export type StudyStatus = 'none' | 'learning' | 'mastered';

export type ProofViewMode = 'both' | 'full' | 'short';

export type SidebarFilter = 'all' | 'bookmarks' | 'errata' | 'unlearned' | 'proofs';

export type ActiveTab = 'questions' | 'levakov69' | 'levakov2014' | 'test' | 'errata';

export type ErratumSeverity = 'error' | 'typo' | 'omission';

export interface TopicSection {
  id: TopicId;
  order: number;
  title: string;
  shortTitle: string;
  chapters: string;
  range: [number, number];
}

export interface TextbookErratum {
  id: string;
  location: string;
  severity: ErratumSeverity;
  text: string;
  correction: string;
}

export interface ExamQuestion {
  id: number;
  topicId: TopicId;
  title: string;
  kind: QuestionKind;
  textbookRef: string;
  statement?: string;
  fullProof?: string;
  shortProof?: string;
  explanation?: string;
  extraNote?: string;
  comparison?: string;
  errata?: TextbookErratum[];
}

export interface TestDefinition {
  id: string;
  order: number;
  title: string;
  textbookRef: string;
  content: string;
  erratum?: TextbookErratum;
}

export interface TestFormulation {
  id: number;
  title: string;
  textbookRef: string;
  statement: string;
  linkedQuestionId?: number;
}

export interface UserStudyState {
  status: Record<number, StudyStatus>;
  bookmarks: Record<number, boolean>;
}

export interface ErratumEntry {
  questionId: number;
  questionTitle: string;
  textbookRef: string;
  erratum: TextbookErratum;
}

export interface ProgressStats {
  total: number;
  mastered: number;
  learning: number;
  unlearned: number;
  bookmarked: number;
  percentMastered: number;
}
