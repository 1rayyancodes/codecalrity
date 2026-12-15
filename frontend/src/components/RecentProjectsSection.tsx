'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  EyeOff,
  FileCode2,
  FolderKanban,
  MoreVertical,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button, buttonClasses } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  deleteProjectPermanently,
  getRecentProjects,
  hideProjectFromRecent,
  type ProjectStatus,
  type RecentProjectItem,
} from '@/lib/api';

const STATUS_META: Record<
  ProjectStatus,
  { label: string; variant: BadgeVariant }
> = {
  analyzed: { label: 'Analyzed', variant: 'success' },
  scanned: { label: 'Scanned', variant: 'cyan' },
  uploaded: { label: 'Uploaded', variant: 'neutral' },
};

function formatTimestamp(isoString: string | null): string {
  if (!isoString) return 'Not analyzed yet';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function RecentProjectsSection() {
  const [projects, setProjects] = useState<RecentProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [pendingActionId, setPendingActionId] = useState<string | null>(null);

  const [confirmDeleteProject, setConfirmDeleteProject] =
    useState<RecentProjectItem | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProjects() {
      try {
        const list = await getRecentProjects();
        if (cancelled) return;
        setProjects(list);
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load recent projects.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchProjects();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter((project) =>
      project.name.toLowerCase().includes(query),
    );
  }, [projects, searchQuery]);

  const handleHideFromRecent = async (project: RecentProjectItem) => {
    setOpenMenuId(null);
    setPendingActionId(project.id);
    setFeedback(null);

    try {
      const res = await hideProjectFromRecent(project.id);
      setFeedback({ type: 'success', message: res.message });
      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Failed to remove project from Recent Projects.',
      });
    } finally {
      setPendingActionId(null);
    }
  };

  const handleConfirmPermanentDelete = async () => {
    if (!confirmDeleteProject) return;
    const target = confirmDeleteProject;
    setPendingActionId(target.id);
    setFeedback(null);

    try {
      const res = await deleteProjectPermanently(target.id);
      setConfirmDeleteProject(null);
      setFeedback({ type: 'success', message: res.message });
      setReloadKey((prev) => prev + 1);
    } catch (err) {
      setConfirmDeleteProject(null);
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Failed to permanently delete project.',
      });
    } finally {
      setPendingActionId(null);
    }
  };

  return (
    <section id="workspace" className="bg-[#000000] py-14">
      <div className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#4F8CFF]">
              Workspace History
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-[#F1F5F9] sm:text-xl">
              Recent Projects
            </h2>
            <p className="text-xs text-[#94A3B8] sm:text-sm">
              Reopen previously uploaded and analyzed codebases without entering
              project IDs.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name..."
              aria-label="Search projects by name"
              className="h-9 w-full rounded-lg border border-[#22304A] bg-[#090D16] pl-8 pr-3 text-xs text-[#F1F5F9] placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B7CFF]"
            />
          </div>
        </div>

        {feedback && (
          <div
            className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-xs ${
              feedback.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              )}
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss message"
              className="rounded p-0.5 hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {loading ? (
          <LoadingState message="Loading recent projects..." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => {
              setLoading(true);
              setError(null);
              setReloadKey((prev) => prev + 1);
            }}
          />
        ) : projects.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-slate-400">
                <FolderKanban className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-200">
                  No projects analyzed yet
                </p>
                <p className="text-xs text-slate-400">
                  Upload a project ZIP archive above to scan and visualize your
                  codebase.
                </p>
              </div>
              <a
                href="#upload-project"
                className={buttonClasses('primary', 'sm')}
              >
                Upload a Project
              </a>
            </CardContent>
          </Card>
        ) : filteredProjects.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-sm font-medium text-slate-200">
                No projects match &ldquo;{searchQuery.trim()}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try a different project name or clear your search filter.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const statusInfo = STATUS_META[project.status];
              const isMenuOpen = openMenuId === project.id;
              const isBusy = pendingActionId === project.id;
              const encodedId = encodeURIComponent(project.id);

              return (
                <Card
                  key={project.id}
                  className="relative flex flex-col justify-between border-[#22304A] bg-[#131C2B] transition-colors duration-150 hover:border-[#4F8CFF]/50"
                >
                  <CardContent className="space-y-4 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <h3
                          className="truncate text-sm font-semibold text-white"
                          title={project.name}
                        >
                          {project.name}
                        </h3>
                        <Badge variant={statusInfo.variant} dot>
                          {statusInfo.label}
                        </Badge>
                      </div>

                      {/* Three-dot management menu */}
                      <div className="relative">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            setOpenMenuId(isMenuOpen ? null : project.id)
                          }
                          aria-label={`Manage ${project.name}`}
                          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-40"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {isMenuOpen && (
                          <div className="absolute right-0 top-8 z-20 w-56 rounded-lg border border-slate-700/80 bg-[#0e131d] p-1 shadow-lg">
                            <button
                              type="button"
                              onClick={() => void handleHideFromRecent(project)}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs text-slate-200 hover:bg-slate-800"
                            >
                              <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                              Remove from Recent Projects
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setConfirmDeleteProject(project);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs text-rose-300 hover:bg-rose-500/15"
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                              Delete Project Permanently
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-400">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        <span className="truncate">
                          {project.lastAnalyzedAt
                            ? `Analyzed ${formatTimestamp(project.lastAnalyzedAt)}`
                            : `Uploaded ${formatTimestamp(project.createdAt)}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                        <span>
                          {project.totalFiles}{' '}
                          {project.totalFiles === 1
                            ? 'source file'
                            : 'source files'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#22304A] pt-3">
                      <Link
                        href={`/projects/${encodedId}/graph`}
                        className={`${buttonClasses('primary', 'sm')} w-full border-[#8B7CFF]/40 bg-[#8B7CFF] text-[#090D16] hover:bg-[#7b6bf5]`}
                      >
                        Open Project
                      </Link>
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
                        <Link
                          href={`/projects/${encodedId}/graph`}
                          className="rounded border border-[#22304A] bg-[#090D16] py-1 text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/50 hover:text-[#F1F5F9]"
                        >
                          Graph
                        </Link>
                        <Link
                          href={`/projects/${encodedId}/architecture`}
                          className="rounded border border-[#22304A] bg-[#090D16] py-1 text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/50 hover:text-[#F1F5F9]"
                        >
                          Architecture
                        </Link>
                        <Link
                          href={`/projects/${encodedId}/statistics`}
                          className="rounded border border-[#22304A] bg-[#090D16] py-1 text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/50 hover:text-[#F1F5F9]"
                        >
                          Statistics
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Permanent Delete Confirmation Modal */}
      {confirmDeleteProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <Card className="w-full max-w-md border-slate-700 bg-[#111724]">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                  <Trash2 className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <h3
                    id="delete-project-title"
                    className="text-sm font-semibold text-white"
                  >
                    Delete &ldquo;{confirmDeleteProject.name}&rdquo;?
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Are you sure you want to permanently delete this project?
                    All associated analysis data and uploaded files will be
                    deleted. This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={pendingActionId === confirmDeleteProject.id}
                  onClick={() => setConfirmDeleteProject(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  disabled={pendingActionId === confirmDeleteProject.id}
                  onClick={() => void handleConfirmPermanentDelete()}
                >
                  {pendingActionId === confirmDeleteProject.id
                    ? 'Deleting...'
                    : 'Delete Permanently'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </section>
  );
}
