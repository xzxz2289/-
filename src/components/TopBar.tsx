import { Menu, Shuffle } from 'lucide-react';
import type { ActiveTab } from '../types';

interface TopBarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenTicket: () => void;
  onToggleMobileDrawer: () => void;
  questionCount: number;
  levakovCount: number;
  levakov2014Count: number;
  errataCount: number;
}

export function TopBar({
  activeTab,
  onTabChange,
  onOpenTicket,
  onToggleMobileDrawer,
  questionCount,
  levakovCount,
  levakov2014Count,
  errataCount,
}: TopBarProps) {
  const navItems: { id: ActiveTab; label: string; mobileLabel?: string; count?: number }[] = [
    { id: 'questions', label: 'Вопросы', count: questionCount },
    { id: 'levakov69', label: 'Леваков', count: levakovCount },
    { id: 'levakov2014', label: 'Леваков 2014', mobileLabel: '2014', count: levakov2014Count },
    { id: 'test', label: 'Тест' },
    { id: 'errata', label: 'Правки', count: errataCount },
  ];

  const isQuestionListTab =
    activeTab === 'questions' || activeTab === 'levakov69' || activeTab === 'levakov2014';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
        {/* Zone 1: Wordmark + mobile drawer trigger */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          {isQuestionListTab && (
            <button
              type="button"
              onClick={onToggleMobileDrawer}
              className="lg:hidden -ml-1.5 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              aria-label="Открыть оглавление"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onTabChange('questions')}
            className="whitespace-nowrap shrink-0 text-left font-sans text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
          >
            Матанализ <span className="hidden sm:inline font-normal text-slate-500 dark:text-slate-400">· 1 семестр</span>
          </button>
        </div>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Основные разделы"
          className="hidden md:flex items-center gap-6 lg:gap-7 shrink-0"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative whitespace-nowrap shrink-0 py-4 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                  active
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
                {item.count !== undefined && (
                  <span className="ml-1.5 font-mono text-[12px] text-slate-400 dark:text-slate-500 tabular-nums">
                    {item.count}
                  </span>
                )}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-700 dark:bg-blue-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onOpenTicket}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-md bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-3 sm:px-3.5 py-2 text-[13px] font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Случайный билет</span>
          <span className="sm:hidden">Билет</span>
        </button>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Разделы (мобильное меню)"
        className="md:hidden flex items-center justify-between border-t border-slate-200 dark:border-slate-800 px-1"
      >
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative whitespace-nowrap flex-1 py-2.5 px-1 text-[11.5px] font-medium transition-colors ${
                active
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.mobileLabel ?? item.label}
              {item.count !== undefined && (
                <span className="ml-0.5 font-mono text-[10px] text-slate-400 dark:text-slate-500 tabular-nums">
                  {item.count}
                </span>
              )}
              {active && (
                <span className="absolute inset-x-1 bottom-0 h-0.5 bg-blue-700 dark:bg-blue-400" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
