import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { type RefObject, useMemo, useState } from 'react';
import { TOPIC_SECTIONS } from '../data/topics';
import type {
  ExamQuestion,
  ProgressStats,
  SidebarFilter,
  TopicId,
  TopicSection,
  UserStudyState,
} from '../types';

interface SidebarProps {
  questions: ExamQuestion[];
  filteredQuestions: ExamQuestion[];
  selectedId: number;
  onSelectQuestion: (id: number) => void;
  search: string;
  onSearchChange: (val: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  filter: SidebarFilter;
  onFilterChange: (f: SidebarFilter) => void;
  studyState: UserStudyState;
  stats: ProgressStats;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  topics?: TopicSection[];
  drawerTitle?: string;
  sourceNote?: string;
}

const FILTER_OPTIONS: { id: SidebarFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'unlearned', label: 'Осталось' },
  { id: 'bookmarks', label: 'Закладки' },
  { id: 'errata', label: 'Правки' },
  { id: 'proofs', label: 'Док-ва' },
];

export function Sidebar({
  filteredQuestions,
  selectedId,
  onSelectQuestion,
  search,
  onSearchChange,
  searchInputRef,
  filter,
  onFilterChange,
  studyState,
  stats,
  darkMode,
  onToggleDarkMode,
  mobileOpen,
  onCloseMobile,
  topics = TOPIC_SECTIONS,
  drawerTitle = 'Оглавление (92)',
  sourceNote = 'Леваков и др., ч. 1, 2024',
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState<Partial<Record<TopicId, boolean>>>({});

  const grouped = useMemo(() => {
    const map = new Map<TopicId, ExamQuestion[]>();
    for (const q of filteredQuestions) {
      const list = map.get(q.topicId) ?? [];
      list.push(q);
      map.set(q.topicId, list);
    }
    return topics.map((section) => ({
      section,
      items: map.get(section.id) ?? [],
    })).filter((g) => g.items.length > 0);
  }, [filteredQuestions, topics]);

  const toggleSection = (id: TopicId) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (id: number) => {
    onSelectQuestion(id);
    onCloseMobile();
  };

  const content = (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900">
      {/* Search + Progress */}
      <div className="border-b border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Поиск по номеру, теме… (/)"
            className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2 pl-9 pr-8 text-[13.5px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-600"
            aria-label="Поиск вопросов"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Очистить поиск"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-1">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onFilterChange(opt.id)}
                className={`whitespace-nowrap rounded px-1.5 py-1 text-[11.5px] font-medium transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Study progress */}
        <div className="pt-1 space-y-1.5">
          <div className="flex items-center justify-between text-[12px] text-slate-600 dark:text-slate-400">
            <span>
              Выучено:{' '}
              <strong className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {stats.mastered}/{stats.total}
              </strong>
            </span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
              {stats.percentMastered}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-500 transition-[width] duration-300"
              style={{ width: `${stats.percentMastered}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question tree */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-3">
        {grouped.length === 0 ? (
          <div className="px-3 py-8 text-center text-[13.5px] text-slate-500 dark:text-slate-400">
            По вашему фильтру ничего не найдено.
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onFilterChange('all');
              }}
              className="mt-2 block mx-auto text-blue-700 dark:text-blue-400 font-medium hover:underline"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          grouped.map(({ section, items }) => {
            const isCollapsed = !search && filter === 'all' && Boolean(collapsed[section.id]);
            return (
              <div key={section.id} className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="flex w-full items-center gap-1.5 rounded px-2 py-1.5 text-left text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate flex-1">
                    {section.order}. {section.shortTitle}
                  </span>
                  <span className="font-mono text-[11px] font-normal text-slate-400 tabular-nums">
                    {section.range[0]}–{section.range[1]}
                  </span>
                </button>

                {!isCollapsed && (
                  <div className="space-y-0.5 pl-1">
                    {items.map((item) => {
                      const active = item.id === selectedId;
                      const status = studyState.status[item.id] ?? 'none';
                      const bookmarked = Boolean(studyState.bookmarks[item.id]);
                      const hasErrata = Boolean(item.errata && item.errata.length > 0);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item.id)}
                          className={`group flex w-full items-start gap-2 rounded-md px-2.5 py-2 text-left text-[13.5px] leading-[1.35] transition-colors ${
                            active
                              ? 'bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:text-blue-200 font-medium'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <span
                            className={`mt-0.5 font-mono text-[12px] tabular-nums shrink-0 w-5 text-right ${
                              active
                                ? 'text-blue-700 dark:text-blue-400 font-semibold'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {item.id}
                          </span>
                          <span className="min-w-0 flex-1 line-clamp-2">{item.title}</span>
                          <span className="mt-0.5 flex items-center gap-1 shrink-0">
                            {hasErrata && (
                              <AlertTriangle
                                className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400"
                                aria-label="Есть правка к учебнику"
                              />
                            )}
                            {bookmarked && (
                              <Bookmark
                                className="h-3.5 w-3.5 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400"
                                aria-label="В закладках"
                              />
                            )}
                            {status === 'mastered' ? (
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                                aria-label="Выучен"
                              />
                            ) : status === 'learning' ? (
                              <Clock
                                className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400"
                                aria-label="В процессе"
                              />
                            ) : (
                              <Circle className="h-3 w-3 text-slate-300 dark:text-slate-700 opacity-0 group-hover:opacity-100" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer: theme toggle + textbook note */}
      <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-2 text-[12px] text-slate-500 dark:text-slate-400">
        <span className="truncate">{sourceNote}</span>
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          aria-label={darkMode ? 'Светлая тема' : 'Тёмная тема'}
        >
          {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          <span>{darkMode ? 'Светлая' : 'Тёмная'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="no-print hidden lg:block w-[320px] xl:w-[340px] shrink-0 border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-3.5rem)] sticky top-14">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="no-print fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Оглавление вопросов"
        >
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex w-[88vw] max-w-[340px] flex-col h-full border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <span className="text-[14px] font-semibold text-slate-900 dark:text-slate-100">
                {drawerTitle}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Закрыть оглавление"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{content}</div>
          </div>
        </div>
      )}
    </>
  );
}
