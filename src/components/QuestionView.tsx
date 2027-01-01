import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  GitCompareArrows,
  Printer,
} from 'lucide-react';
import { TOPIC_SECTIONS } from '../data/topics';
import type { ExamQuestion, ProofViewMode, StudyStatus, TopicSection } from '../types';
import { getErratumSeverityLabel, getQuestionKindLabel } from '../utils/study';
import { MathContent } from './MathContent';

interface QuestionViewProps {
  question: ExamQuestion;
  totalQuestions: number;
  status: StudyStatus;
  bookmarked: boolean;
  proofMode: ProofViewMode;
  onStatusChange: (status: StudyStatus) => void;
  onToggleBookmark: () => void;
  onProofModeChange: (mode: ProofViewMode) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  topics?: TopicSection[];
  itemLabel?: string;
}

const PROOF_MODES: { id: ProofViewMode; label: string }[] = [
  { id: 'both', label: 'Обе версии' },
  { id: 'full', label: 'Полная' },
  { id: 'short', label: 'Краткая' },
];

const STATUS_OPTIONS: { id: StudyStatus; label: string }[] = [
  { id: 'none', label: 'Не изучен' },
  { id: 'learning', label: 'В процессе' },
  { id: 'mastered', label: 'Выучен' },
];

export function QuestionView({
  question,
  totalQuestions,
  status,
  bookmarked,
  proofMode,
  onStatusChange,
  onToggleBookmark,
  onProofModeChange,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  topics = TOPIC_SECTIONS,
  itemLabel = 'Вопрос',
}: QuestionViewProps) {
  const section = topics.find((s) => s.id === question.topicId);
  const hasProof = Boolean(question.fullProof || question.shortProof);

  const showFull = proofMode === 'both' || proofMode === 'full';
  const showShort = proofMode === 'both' || proofMode === 'short';

  return (
    <article className="mx-auto w-full max-w-[780px] min-w-0 px-4 sm:px-8 py-6 sm:py-10">
      {/* Metadata line (unboxed, dot-separated, zero static pills) */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500 dark:text-slate-400">
        <span className="font-mono font-medium text-blue-700 dark:text-blue-400 tabular-nums">
          {itemLabel} {question.id} из {totalQuestions}
        </span>
        <span aria-hidden="true">·</span>
        <span>{section ? `${section.order}. ${section.shortTitle}` : ''}</span>
        <span aria-hidden="true">·</span>
        <span>{question.textbookRef}</span>
        <span aria-hidden="true">·</span>
        <span>{getQuestionKindLabel(question.kind)}</span>
      </div>

      {/* Title */}
      <h1 className="mt-3 font-serif text-[26px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-slate-900 dark:text-slate-50">
        {question.title}
      </h1>

      {/* Controls row: status, bookmark, print */}
      <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 dark:border-slate-800 py-3">
        <div
          className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
          role="group"
          aria-label="Статус изучения"
        >
          {STATUS_OPTIONS.map((opt) => {
            const active = status === opt.id;
            const activeStyle =
              opt.id === 'mastered'
                ? 'bg-emerald-600 text-white dark:bg-emerald-600'
                : opt.id === 'learning'
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                  : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100';
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onStatusChange(opt.id)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active
                    ? activeStyle
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {opt.id === 'mastered' ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : opt.id === 'learning' ? (
                  <Clock className="h-3.5 w-3.5" />
                ) : (
                  <Circle className="h-3.5 w-3.5" />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
              bookmarked
                ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
            aria-pressed={bookmarked}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            <span>{bookmarked ? 'В закладках' : 'Закладка'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-2.5 py-1.5 text-[12.5px] font-medium text-slate-700 dark:text-slate-300 transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Печать</span>
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="mt-7 space-y-8">
        {/* Statement / Formulation */}
        {question.statement && (
          <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Формулировка / определение
            </h2>
            <MathContent content={question.statement} />
          </section>
        )}

        {/* Proof view mode switcher */}
        {hasProof && (
          <div className="space-y-6">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Доказательство
              </h2>
              <div
                className="inline-flex items-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
                role="tablist"
                aria-label="Режим отображения доказательства"
              >
                {PROOF_MODES.map((m) => {
                  const active = proofMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onProofModeChange(m.id)}
                      className={`rounded px-2.5 py-1 text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'bg-blue-700 text-white dark:bg-blue-600'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {showShort && question.shortProof && (
              <section className="rounded-lg border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25 p-5 sm:p-6">
                <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                  Краткая версия доказательства
                </h3>
                <MathContent content={question.shortProof} compact />
              </section>
            )}

            {showFull && question.fullProof && (
              <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
                <h3 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Полная версия доказательства
                </h3>
                <MathContent content={question.fullProof} />
              </section>
            )}
          </div>
        )}

        {/* Explanation (for non-proof or mixed questions) */}
        {question.explanation && (
          <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Подробное объяснение
            </h2>
            <MathContent content={question.explanation} />
          </section>
        )}

        {/* Extra note */}
        {question.extraNote && (
          <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/60 p-5">
            <h2 className="mb-2.5 text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Замечание и примеры
            </h2>
            <MathContent content={question.extraNote} compact />
          </section>
        )}

        {/* Comparison between 2014 and 2024 textbook solutions */}
        {question.comparison && (
          <section
            aria-label="Сравнение решений с изданием 2024 года"
            className="rounded-lg border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/55 dark:bg-indigo-950/25 p-5 sm:p-6"
          >
            <div className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
              <GitCompareArrows className="h-4 w-4 shrink-0" />
              <h2>Чем отличается от издания 2024 года</h2>
            </div>
            <MathContent content={question.comparison} compact />
          </section>
        )}

        {/* Textbook errata / corrections — strictly at the bottom of the answer */}
        {question.errata && question.errata.length > 0 && (
          <section
            aria-label="Правки к учебнику"
            className="space-y-3 pt-2"
          >
            {question.errata.map((err) => (
              <div
                key={err.id}
                className="rounded-lg border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 p-5"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span className="font-semibold">Правка к учебнику</span>
                  <span aria-hidden="true">·</span>
                  <span>{getErratumSeverityLabel(err.severity)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-800/90 dark:text-amber-300/80">{err.location}</span>
                </div>
                <div className="mt-3 space-y-2.5 text-amber-950 dark:text-amber-100">
                  <MathContent
                    content={err.text}
                    compact
                    className="!text-amber-950 dark:!text-amber-100"
                  />
                  <div className="border-t border-amber-200 dark:border-amber-800/60 pt-2.5">
                    <div className="mb-1 text-[11.5px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Как правильно
                    </div>
                    <MathContent
                      content={err.correction}
                      compact
                      className="!text-amber-950 dark:!text-amber-100"
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Prev / Next navigation */}
      <nav
        aria-label="Навигация между вопросами"
        className="no-print mt-12 flex items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-6"
      >
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13.5px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Предыдущий</span>
        </button>

        <span className="hidden sm:inline font-mono text-[12px] text-slate-400 dark:text-slate-500">
          Клавиши J / K для перехода
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-[13.5px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <span>Следующий</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </nav>
    </article>
  );
}
