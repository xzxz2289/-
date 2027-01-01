import { AlertTriangle, ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TEST_DEFINITIONS, TEST_FORMULATIONS } from '../data/testQuestions';
import { getErratumSeverityLabel, normalizeQuery } from '../utils/study';
import { MathContent } from './MathContent';

interface TestSectionViewProps {
  onJumpToQuestion: (id: number) => void;
}

type TestSubTab = 'definitions' | 'formulations';

export function TestSectionView({ onJumpToQuestion }: TestSectionViewProps) {
  const [subTab, setSubTab] = useState<TestSubTab>('definitions');
  const [query, setQuery] = useState('');

  const filteredDefs = useMemo(() => {
    const q = normalizeQuery(query);
    if (!q) return TEST_DEFINITIONS;
    return TEST_DEFINITIONS.filter((d) =>
      normalizeQuery(`${d.order} ${d.title} ${d.textbookRef} ${d.content}`).includes(q)
    );
  }, [query]);

  const filteredForms = useMemo(() => {
    const q = normalizeQuery(query);
    if (!q) return TEST_FORMULATIONS;
    return TEST_FORMULATIONS.filter((f) =>
      normalizeQuery(`${f.id} ${f.title} ${f.textbookRef} ${f.statement}`).includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto w-full max-w-[900px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="text-[13px] text-slate-500 dark:text-slate-400">
          Страница 3 экзаменационного списка · БГУ, 2026–2027
        </div>
        <h1 className="mt-2 font-serif text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-slate-900 dark:text-slate-50">
          Вопросы к тесту
        </h1>
        <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
          Все определения, замечательные пределы, разложения Маклорена, формулы Валлиса и
          Стирлинга, а также 24 обязательные формулировки теорем строго по учебнику Левакова и др.
        </p>

        {/* Tabs + search */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            className="inline-flex w-fit items-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5"
            role="tablist"
            aria-label="Разделы теста"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'definitions'}
              onClick={() => setSubTab('definitions')}
              className={`rounded px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                subTab === 'definitions'
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Определения и формулы ({TEST_DEFINITIONS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'formulations'}
              onClick={() => setSubTab('formulations')}
              className={`rounded px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                subTab === 'formulations'
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              24 формулировки
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Фильтр по тесту…"
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-1.5 pl-9 pr-8 text-[13.5px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
              aria-label="Поиск в вопросах к тесту"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Очистить"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Definitions */}
      {subTab === 'definitions' && (
        <div className="mt-6 space-y-4">
          {filteredDefs.map((def) => (
            <section
              key={def.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h2 className="font-serif text-[20px] font-semibold text-slate-900 dark:text-slate-100">
                  <span className="mr-2 font-mono text-[14px] font-medium text-blue-700 dark:text-blue-400 tabular-nums">
                    {def.order}.
                  </span>
                  {def.title}
                </h2>
                <span className="text-[12.5px] text-slate-500 dark:text-slate-400">
                  {def.textbookRef}
                </span>
              </div>
              <MathContent content={def.content} compact />
              {def.erratum && (
                <div className="mt-4 rounded-md border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 p-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-amber-900 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-semibold">Правка к учебнику</span>
                    <span>·</span>
                    <span>{getErratumSeverityLabel(def.erratum.severity)}</span>
                    <span>·</span>
                    <span>{def.erratum.location}</span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <MathContent
                      content={def.erratum.text}
                      compact
                      className="!text-[14px] !text-amber-950 dark:!text-amber-100"
                    />
                    <MathContent
                      content={def.erratum.correction}
                      compact
                      className="!text-[14px] !text-amber-950 dark:!text-amber-100"
                    />
                  </div>
                </div>
              )}
            </section>
          ))}
          {filteredDefs.length === 0 && (
            <p className="py-10 text-center text-[14px] text-slate-500">
              Ничего не найдено по запросу «{query}».
            </p>
          )}
        </div>
      )}

      {/* 24 Formulations */}
      {subTab === 'formulations' && (
        <div className="mt-6 space-y-4">
          {filteredForms.map((f) => (
            <section
              key={f.id}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h2 className="font-serif text-[20px] font-semibold text-slate-900 dark:text-slate-100">
                    <span className="mr-2 font-mono text-[14px] font-medium text-blue-700 dark:text-blue-400 tabular-nums">
                      {f.id}.
                    </span>
                    {f.title}
                  </h2>
                  <div className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    {f.textbookRef}
                  </div>
                </div>

                {f.linkedQuestionId !== undefined && (
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion(f.linkedQuestionId!)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-700 dark:hover:text-blue-300 hover:border-blue-300 dark:hover:border-blue-700 px-2.5 py-1.5 text-[12.5px] font-medium text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    <span>К вопросу № {f.linkedQuestionId}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <MathContent content={f.statement} compact />
            </section>
          ))}
          {filteredForms.length === 0 && (
            <p className="py-10 text-center text-[14px] text-slate-500">
              Ничего не найдено по запросу «{query}».
            </p>
          )}
        </div>
      )}
    </div>
  );
}
