import { ArrowRight, RefreshCw, X } from 'lucide-react';
import type { ExamQuestion } from '../types';
import { getQuestionKindLabel } from '../utils/study';

interface TicketModalProps {
  open: boolean;
  ticket: ExamQuestion[];
  onClose: () => void;
  onReroll: () => void;
  onSelectQuestion: (id: number) => void;
  subtitle?: string;
}

export function TicketModal({
  open,
  ticket,
  onClose,
  onReroll,
  onSelectQuestion,
  subtitle = 'Один вопрос из первой половины (1–46) и один из второй (47–92)',
}: TicketModalProps) {
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-xl rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div>
            <h2
              id="ticket-modal-title"
              className="text-[18px] font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              Случайный экзаменационный билет
            </h2>
            <p className="mt-0.5 text-[13px] text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Закрыть окно"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {ticket.map((q, idx) => (
            <div key={q.id} className="px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[12px] text-slate-500 dark:text-slate-400">
                    Вопрос билета {idx + 1} ·{' '}
                    <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                      № {q.id}
                    </span>{' '}
                    · {getQuestionKindLabel(q.kind)}
                  </div>
                  <h3 className="mt-1.5 font-serif text-[19px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {q.title}
                  </h3>
                  <div className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
                    {q.textbookRef}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectQuestion(q.id);
                    onClose();
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-300 px-3 py-1.5 text-[13px] font-medium text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <span>Открыть</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-6 py-3.5">
          <button
            type="button"
            onClick={onReroll}
            className="inline-flex items-center gap-2 rounded-md bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-3.5 py-2 text-[13px] font-medium text-white transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Вытянуть другой билет</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-3 py-2 text-[13px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
