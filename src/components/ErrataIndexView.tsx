import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ErratumEntry, ErratumSeverity } from '../types';
import { getErratumSeverityLabel } from '../utils/study';
import { MathContent } from './MathContent';

interface ErrataIndexViewProps {
  entries: ErratumEntry[];
  onJumpToQuestion: (id: number) => void;
}

type SeverityFilter = 'all' | ErratumSeverity;

export function ErrataIndexView({ entries, onJumpToQuestion }: ErrataIndexViewProps) {
  const [severity, setSeverity] = useState<SeverityFilter>('all');

  const counts = useMemo(() => {
    let error = 0;
    let typo = 0;
    let omission = 0;
    for (const e of entries) {
      if (e.erratum.severity === 'error') error += 1;
      else if (e.erratum.severity === 'typo') typo += 1;
      else omission += 1;
    }
    return { all: entries.length, error, typo, omission };
  }, [entries]);

  const filtered = useMemo(() => {
    if (severity === 'all') return entries;
    return entries.filter((e) => e.erratum.severity === severity);
  }, [entries, severity]);

  const filterButtons: { id: SeverityFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Все', count: counts.all },
    { id: 'error', label: 'Ошибки / неточности', count: counts.error },
    { id: 'omission', label: 'Пропуски', count: counts.omission },
    { id: 'typo', label: 'Опечатки', count: counts.typo },
  ];

  return (
    <div className="mx-auto w-full max-w-[900px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="text-[13px] text-slate-500 dark:text-slate-400">
          Сводный реестр · Леваков А. А., Васьковский М. М., Новичкова Д. А., ч. 1, БГУ, 2024
        </div>
        <h1 className="mt-2 font-serif text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
          Правки к учебнику
        </h1>
        <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
          Все найденные при сверке с экзаменационными вопросами ошибки, опечатки, пропуски и темы,
          отсутствующие в первой части пособия.
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5" role="group" aria-label="Фильтр по типу правки">
          {filterButtons.map((btn) => {
            const active = severity === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setSeverity(btn.id)}
                className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {btn.label}
                <span
                  className={`ml-1.5 font-mono text-[12px] tabular-nums ${
                    active ? 'text-slate-300 dark:text-slate-600' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {btn.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {filtered.map((entry) => (
          <section
            key={entry.erratum.id}
            className="rounded-lg border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/25 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span className="font-semibold">
                    {getErratumSeverityLabel(entry.erratum.severity)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.erratum.location}</span>
                </div>
                <h2 className="mt-1.5 font-serif text-[18px] font-semibold text-slate-900 dark:text-slate-100">
                  <span className="mr-1.5 font-mono text-[13px] font-medium text-blue-700 dark:text-blue-400 tabular-nums">
                    № {entry.questionId}
                  </span>
                  {entry.questionTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onJumpToQuestion(entry.questionId)}
                className="shrink-0 inline-flex items-center gap-1 rounded-md border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 px-2.5 py-1.5 text-[12.5px] font-medium text-amber-950 dark:text-amber-200 transition-colors"
              >
                <span>К ответу</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3.5 space-y-2.5">
              <MathContent
                content={entry.erratum.text}
                compact
                className="!text-slate-900 dark:!text-amber-50"
              />
              <div className="border-t border-amber-200 dark:border-amber-800/60 pt-2.5">
                <div className="mb-1 text-[11.5px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Как правильно
                </div>
                <MathContent
                  content={entry.erratum.correction}
                  compact
                  className="!text-slate-900 dark:!text-amber-50"
                />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
