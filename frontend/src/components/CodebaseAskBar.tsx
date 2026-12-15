'use client';

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  askProjectQuestion,
  clearProjectChatHistory,
  getProjectChatHistory,
  type AskHistoryMessage,
} from '@/lib/api';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  referencedFiles?: string[];
  model?: string;
}

interface CodebaseAskBarProps {
  projectId: string;
  mode?: 'bar' | 'page';
}

const STARTER_QUESTIONS = [
  'Summarize the architecture of this codebase',
  'What are the main entry points and modules?',
  'Are there any risky dependencies or code issues?',
];

function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[11px] text-indigo-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedAnswer({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-ul`} className="space-y-1.5 pl-4 list-disc marker:text-indigo-400">
        {listItems.map((item, i) => (
          <li key={i} className="text-slate-200">
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      flushList(`b-${idx}`);
      if (inCodeBlock) {
        blocks.push(
          <pre
            key={`code-${idx}`}
            className="overflow-x-auto rounded-md border border-slate-800 bg-[#0b0f17] p-2.5 font-mono text-[11px] text-slate-200"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>,
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      return;
    }

    if (!trimmed) {
      flushList(`empty-${idx}`);
      return;
    }

    const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      flushList(`h-${idx}`);
      blocks.push(
        <h4
          key={`h-${idx}`}
          className="pt-1 text-xs font-semibold tracking-wide text-indigo-300"
        >
          {renderInlineMarkdown(headingMatch[1])}
        </h4>,
      );
      return;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }

    const numberedMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (numberedMatch) {
      listItems.push(numberedMatch[1]);
      return;
    }

    flushList(`p-${idx}`);
    blocks.push(
      <p key={`p-${idx}`} className="text-slate-200">
        {renderInlineMarkdown(trimmed)}
      </p>,
    );
  });

  flushList('end');

  return <div className="space-y-2 text-xs leading-relaxed">{blocks}</div>;
}

export function CodebaseAskBar({ projectId, mode = 'bar' }: CodebaseAskBarProps) {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(mode === 'page');
  const [isLoading, setIsLoading] = useState(false);
  const [loadedProjectId, setLoadedProjectId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const nextIdRef = useRef(0);
  const isLoadingHistory = Boolean(projectId) && loadedProjectId !== projectId;

  useEffect(() => {
    if (!projectId) return;
    let cancelled = false;

    getProjectChatHistory(projectId)
      .then((rows) => {
        if (cancelled) return;
        setMessages(
          rows.map((r) => ({
            id: r.id,
            role: r.role,
            text: r.text,
            referencedFiles: r.referencedFiles,
            model: r.model ?? undefined,
          })),
        );
      })
      .catch(() => {
        // Ignore history fetch errors so the user can still ask fresh questions
      })
      .finally(() => {
        if (!cancelled) setLoadedProjectId(projectId);
      });

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  async function handleClearHistory() {
    setMessages([]);
    setError(null);
    if (!projectId) return;
    try {
      await clearProjectChatHistory(projectId);
    } catch {
      // Non-fatal if backend delete fails
    }
  }

  async function submitQuestion(rawQuestion: string) {
    const question = rawQuestion.trim();
    if (!question || isLoading) return;

    setIsOpen(true);
    setError(null);
    setPrompt('');

    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `${nextIdRef.current}-user`,
      role: 'user',
      text: question,
    };

    const historyPayload: AskHistoryMessage[] = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await askProjectQuestion(projectId, question, historyPayload);
      nextIdRef.current += 1;
      const modelMsg: ChatMessage = {
        id: `${nextIdRef.current}-model`,
        role: 'model',
        text: res.answer,
        referencedFiles: res.referencedFiles,
        model: res.model,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to get an answer from Gemini.',
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void submitQuestion(prompt);
  }

  const isPage = mode === 'page';

  return (
    <section
      aria-label="Ask Gemini about this codebase"
      className={
        isPage
          ? 'flex h-[calc(100vh-14rem)] min-h-[460px] flex-col rounded-xl border border-slate-800 bg-[#0e131d]'
          : 'sticky bottom-3 z-30 mt-6 rounded-xl border border-slate-800 bg-[#0e131d]/95 shadow-2xl shadow-black/60 backdrop-blur'
      }
    >
      {/* Expandable Conversation Panel */}
      {(isOpen || isPage) && (
        <div
          className={`${
            isPage ? 'flex-1' : 'max-h-96'
          } overflow-y-auto border-b border-slate-800/90 p-4 space-y-3`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>CodeClarity AI (Gemini)</span>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => void handleClearHistory()}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                >
                  <Trash2 className="h-3 w-3" />
                  Clear
                </button>
              )}
              {!isPage && (
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Collapse AI panel"
                  className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {isLoadingHistory && messages.length === 0 && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
              <span>Loading previous conversation...</span>
            </div>
          )}

          {messages.length === 0 && !isLoading && !isLoadingHistory && (
            <div className="space-y-2">
              <p className="text-xs text-slate-400">
                Ask anything about files, architecture, dependencies, or issues in this project:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void submitQuestion(q)}
                    className="rounded-md border border-slate-700/80 bg-[#111724] px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'ml-auto max-w-[85%] bg-indigo-500/15 text-indigo-100 ring-1 ring-indigo-500/30'
                  : 'mr-auto max-w-3xl bg-[#111724] text-slate-200 ring-1 ring-slate-800'
              }`}
            >
              {msg.role === 'user' ? (
                <div className="whitespace-pre-wrap break-words">{msg.text}</div>
              ) : (
                <FormattedAnswer text={msg.text} />
              )}
              {msg.referencedFiles && msg.referencedFiles.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1 border-t border-slate-800/80 pt-2">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500">
                    Context:
                  </span>
                  {msg.referencedFiles.slice(0, 6).map((file) => (
                    <span
                      key={file}
                      className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {file}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
              <span>Analyzing codebase with Gemini...</span>
            </div>
          )}

          {error && (
            <div className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {error}
            </div>
          )}
        </div>
      )}

      {/* Prompt Bar */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 p-2.5">
        {!isPage && (
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Collapse AI answers' : 'Expand AI answers'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#111724] text-indigo-400 transition-colors hover:border-indigo-500/40 hover:text-indigo-300"
          >
            {isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>
        )}

        <div className="relative flex-1">
          <Sparkles className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-indigo-400" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Ask Gemini about this codebase (e.g., How does auth work?)..."
            className="h-9 w-full rounded-lg border border-slate-800 bg-[#111724] pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          <span>Ask</span>
        </button>
      </form>
    </section>
  );
}
