import React from 'react';
import { Search, Layers, Sparkles } from 'lucide-react';

/**
 * Above-the-fold value proposition + task entry points (end-to-end review
 * P1: "a newcomer sees a list of rows, not what this is, why trust it —
 * add a one-line hero plus 3 task entry points"). Compact by design: one
 * line of copy and one row of chips, so the chrome cost stays small.
 */

export type TaskId = 'vector-db' | 'agent-framework' | 'rag-stack';

export const TASKS: { id: TaskId; label: string; hint: string }[] = [
  { id: 'vector-db', label: 'Pick a vector DB', hint: 'vector-search jobs' },
  { id: 'agent-framework', label: 'Choose an agent framework', hint: 'tools matching "agent"' },
  { id: 'rag-stack', label: 'Design a RAG stack', hint: 'tools matching "rag"' },
];

export const HeroTasks: React.FC<{ onTask: (id: TaskId) => void }> = ({ onTask }) => (
  <section
    aria-label="Start here"
    className="px-4 sm:px-8 pt-5 pb-1 bg-surface/50 border-b border-line"
  >
    <p className="text-[14px] sm:text-[15px] leading-snug text-ink">
      The opinionated, schema-validated catalogue of AI engineering tools —{' '}
      <span className="text-muted dark:text-neutral-400">
        catalogue entries carry dated reviews and agent-readable data; tools also carry a verdict.
      </span>
    </p>
    <div className="flex flex-wrap items-center gap-2 mt-2.5 mb-1">
      <span className="text-micro font-mono uppercase tracking-wider text-ink-3 mr-1">
        Start with a task
      </span>
      {TASKS.map((t, i) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onTask(t.id)}
          title={t.hint}
          className="h-8 px-3 rounded-full border border-line bg-field text-caption font-medium text-ink hover:border-line-strong hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center gap-1.5 tap transition-colors"
        >
          {i === 0 ? (
            <Search className="size-3.5 text-sky-700 dark:text-sky-400" />
          ) : i === 1 ? (
            <Sparkles className="size-3.5 text-sky-700 dark:text-sky-400" />
          ) : (
            <Layers className="size-3.5 text-sky-700 dark:text-sky-400" />
          )}
          {t.label}
        </button>
      ))}
    </div>
  </section>
);
