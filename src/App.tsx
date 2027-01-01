import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ErrataIndexView } from './components/ErrataIndexView';
import { QuestionView } from './components/QuestionView';
import { Sidebar } from './components/Sidebar';
import { TestSectionView } from './components/TestSectionView';
import { TicketModal } from './components/TicketModal';
import { TopBar } from './components/TopBar';
import { LEVAKOV69_QUESTIONS } from './data/levakov69';
import { LEVAKOV69_TOPICS } from './data/levakov69-topics';
import { ALL_QUESTIONS } from './data/questions';
import { TOPIC_SECTIONS } from './data/topics';
import type {
  ActiveTab,
  ExamQuestion,
  ProofViewMode,
  SidebarFilter,
  StudyStatus,
  UserStudyState,
} from './types';
import {
  collectAllErrata,
  computeProgressStats,
  filterQuestions,
  pickRandomTicket,
} from './utils/study';

const STORAGE_KEYS = {
  studyState: 'matan_exam_state_v1',
  lastQuestion: 'matan_last_question',
  levakovStudyState: 'matan_levakov69_state_v1',
  levakovLastQuestion: 'matan_levakov69_last_question',
  theme: 'matan_theme',
  proofMode: 'matan_proof_mode',
} as const;

function loadStudyState(key: string): UserStudyState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { status: {}, bookmarks: {} };
    const parsed = JSON.parse(raw) as Partial<UserStudyState>;
    return {
      status: parsed.status && typeof parsed.status === 'object' ? parsed.status : {},
      bookmarks:
        parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : {},
    };
  } catch {
    return { status: {}, bookmarks: {} };
  }
}

function loadTheme(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
  } catch {
    return false;
  }
}

function loadProofMode(): ProofViewMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.proofMode);
    if (raw === 'both' || raw === 'full' || raw === 'short') return raw;
    return 'both';
  } catch {
    return 'both';
  }
}

function loadLastQuestion(key: string, max: number): number {
  try {
    const raw = Number(localStorage.getItem(key));
    if (Number.isInteger(raw) && raw >= 1 && raw <= max) return raw;
    return 1;
  } catch {
    return 1;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('questions');

  // 92-question exam state
  const [selectedId, setSelectedId] = useState<number>(() =>
    loadLastQuestion(STORAGE_KEYS.lastQuestion, ALL_QUESTIONS.length)
  );
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<SidebarFilter>('all');
  const [studyState, setStudyState] = useState<UserStudyState>(() =>
    loadStudyState(STORAGE_KEYS.studyState)
  );

  // 69-question Levakov (2026 autumn) state
  const [levakovSelectedId, setLevakovSelectedId] = useState<number>(() =>
    loadLastQuestion(STORAGE_KEYS.levakovLastQuestion, LEVAKOV69_QUESTIONS.length)
  );
  const [levakovSearch, setLevakovSearch] = useState('');
  const [levakovFilter, setLevakovFilter] = useState<SidebarFilter>('all');
  const [levakovStudyState, setLevakovStudyState] = useState<UserStudyState>(() =>
    loadStudyState(STORAGE_KEYS.levakovStudyState)
  );

  const [darkMode, setDarkMode] = useState<boolean>(loadTheme);
  const [proofMode, setProofMode] = useState<ProofViewMode>(loadProofMode);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [ticketSource, setTicketSource] = useState<'questions' | 'levakov69'>('questions');
  const [ticket, setTicket] = useState<ExamQuestion[]>([]);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  // Persist dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  // Persist 92-question progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.studyState, JSON.stringify(studyState));
    } catch {
      // ignore
    }
  }, [studyState]);

  // Persist 69-question Levakov progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.levakovStudyState, JSON.stringify(levakovStudyState));
    } catch {
      // ignore
    }
  }, [levakovStudyState]);

  // Persist proof mode
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.proofMode, proofMode);
    } catch {
      // ignore
    }
  }, [proofMode]);

  // Persist last selected questions
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lastQuestion, String(selectedId));
    } catch {
      // ignore
    }
  }, [selectedId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.levakovLastQuestion, String(levakovSelectedId));
    } catch {
      // ignore
    }
  }, [levakovSelectedId]);

  // Derived data for active question bank
  const isLevakov = activeTab === 'levakov69';
  const activeList = isLevakov ? LEVAKOV69_QUESTIONS : ALL_QUESTIONS;
  const activeTopics = isLevakov ? LEVAKOV69_TOPICS : TOPIC_SECTIONS;
  const activeSelectedId = isLevakov ? levakovSelectedId : selectedId;
  const activeSearch = isLevakov ? levakovSearch : search;
  const activeFilter = isLevakov ? levakovFilter : filter;
  const activeStudyState = isLevakov ? levakovStudyState : studyState;

  const filteredQuestions = useMemo(
    () => filterQuestions(activeList, activeSearch, activeFilter, activeStudyState),
    [activeList, activeSearch, activeFilter, activeStudyState]
  );

  const stats = useMemo(
    () => computeProgressStats(activeList, activeStudyState),
    [activeList, activeStudyState]
  );

  const allErrata = useMemo(() => collectAllErrata(ALL_QUESTIONS), []);

  const currentQuestion = useMemo(
    () => activeList.find((q) => q.id === activeSelectedId) ?? activeList[0],
    [activeList, activeSelectedId]
  );

  const currentIndex = useMemo(
    () => activeList.findIndex((q) => q.id === currentQuestion.id),
    [activeList, currentQuestion]
  );

  const selectQuestion = useCallback((id: number) => {
    setSelectedId(id);
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const selectLevakovQuestion = useCallback((id: number) => {
    setLevakovSelectedId(id);
    setActiveTab('levakov69');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectActiveQuestion = isLevakov ? selectLevakovQuestion : selectQuestion;

  const handleStatusChange = useCallback(
    (status: StudyStatus) => {
      const setter = isLevakov ? setLevakovStudyState : setStudyState;
      setter((prev) => {
        const nextStatus = { ...prev.status };
        if (status === 'none') delete nextStatus[currentQuestion.id];
        else nextStatus[currentQuestion.id] = status;
        return { ...prev, status: nextStatus };
      });
    },
    [isLevakov, currentQuestion.id]
  );

  const handleToggleBookmark = useCallback(() => {
    const setter = isLevakov ? setLevakovStudyState : setStudyState;
    setter((prev) => {
      const nextBookmarks = { ...prev.bookmarks };
      if (nextBookmarks[currentQuestion.id]) delete nextBookmarks[currentQuestion.id];
      else nextBookmarks[currentQuestion.id] = true;
      return { ...prev, bookmarks: nextBookmarks };
    });
  }, [isLevakov, currentQuestion.id]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      handleSelectActiveQuestion(activeList[currentIndex - 1].id);
    }
  }, [activeList, currentIndex, handleSelectActiveQuestion]);

  const handleNext = useCallback(() => {
    if (currentIndex < activeList.length - 1) {
      handleSelectActiveQuestion(activeList[currentIndex + 1].id);
    }
  }, [activeList, currentIndex, handleSelectActiveQuestion]);

  const handleOpenTicket = useCallback(() => {
    const source: 'questions' | 'levakov69' =
      activeTab === 'levakov69' ? 'levakov69' : 'questions';
    const pool = source === 'levakov69' ? LEVAKOV69_QUESTIONS : ALL_QUESTIONS;
    setTicketSource(source);
    setTicket(pickRandomTicket(pool, 2));
    setTicketOpen(true);
  }, [activeTab]);

  const handleRerollTicket = useCallback(() => {
    const pool = ticketSource === 'levakov69' ? LEVAKOV69_QUESTIONS : ALL_QUESTIONS;
    setTicket(pickRandomTicket(pool, 2));
  }, [ticketSource]);

  const isQuestionListTab = activeTab === 'questions' || activeTab === 'levakov69';

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (ticketOpen) setTicketOpen(false);
        if (mobileDrawerOpen) setMobileDrawerOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (inInput || ticketOpen) return;

      if (e.key === '/' && isQuestionListTab) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (isQuestionListTab) {
        if (e.key === 'j' || e.key === 'ArrowRight') {
          handleNext();
        } else if (e.key === 'k' || e.key === 'ArrowLeft') {
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuestionListTab, handleNext, handlePrev, mobileDrawerOpen, ticketOpen]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
      <TopBar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setMobileDrawerOpen(false);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onOpenTicket={handleOpenTicket}
        onToggleMobileDrawer={() => setMobileDrawerOpen((o) => !o)}
        questionCount={ALL_QUESTIONS.length}
        levakovCount={LEVAKOV69_QUESTIONS.length}
        errataCount={allErrata.length}
      />

      {isQuestionListTab && (
        <div className="mx-auto flex max-w-[1600px] min-h-[calc(100vh-3.5rem)]">
          <Sidebar
            key={activeTab}
            questions={activeList}
            filteredQuestions={filteredQuestions}
            selectedId={currentQuestion.id}
            onSelectQuestion={handleSelectActiveQuestion}
            search={activeSearch}
            onSearchChange={isLevakov ? setLevakovSearch : setSearch}
            searchInputRef={searchInputRef}
            filter={activeFilter}
            onFilterChange={isLevakov ? setLevakovFilter : setFilter}
            studyState={activeStudyState}
            stats={stats}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            mobileOpen={mobileDrawerOpen}
            onCloseMobile={() => setMobileDrawerOpen(false)}
            topics={activeTopics}
            drawerTitle={isLevakov ? 'Леваков, осень 2026 (69)' : 'Оглавление (92)'}
          />
          <main ref={mainRef} className="min-w-0 flex-1 bg-slate-50 dark:bg-slate-950">
            <QuestionView
              question={currentQuestion}
              totalQuestions={activeList.length}
              status={activeStudyState.status[currentQuestion.id] ?? 'none'}
              bookmarked={Boolean(activeStudyState.bookmarks[currentQuestion.id])}
              proofMode={proofMode}
              onStatusChange={handleStatusChange}
              onToggleBookmark={handleToggleBookmark}
              onProofModeChange={setProofMode}
              onPrev={handlePrev}
              onNext={handleNext}
              hasPrev={currentIndex > 0}
              hasNext={currentIndex < activeList.length - 1}
              topics={activeTopics}
              itemLabel={isLevakov ? 'Билет (Леваков)' : 'Вопрос'}
            />
          </main>
        </div>
      )}

      {activeTab === 'test' && (
        <main className="min-w-0">
          <TestSectionView onJumpToQuestion={selectQuestion} />
        </main>
      )}

      {activeTab === 'errata' && (
        <main className="min-w-0">
          <ErrataIndexView entries={allErrata} onJumpToQuestion={selectQuestion} />
        </main>
      )}

      <TicketModal
        open={ticketOpen}
        ticket={ticket}
        onClose={() => setTicketOpen(false)}
        onReroll={handleRerollTicket}
        onSelectQuestion={ticketSource === 'levakov69' ? selectLevakovQuestion : selectQuestion}
        subtitle={
          ticketSource === 'levakov69'
            ? 'Леваков, осень 2026: один билет из 1–35 и один из 36–69'
            : 'Один вопрос из первой половины (1–46) и один из второй (47–92)'
        }
      />
    </div>
  );
}
