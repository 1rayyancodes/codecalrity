'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import {
  Activity,
  BarChart3,
  ChevronRight,
  Code2,
  Cpu,
  FolderTree,
  GitBranch,
  Home,
  Menu,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { CodebaseAskBar } from '@/components/CodebaseAskBar';

export type ProjectTab =
  | 'graph'
  | 'architecture'
  | 'circular'
  | 'impact'
  | 'statistics'
  | 'intelligence'
  | 'ask';

interface ProjectShellProps {
  projectId: string;
  activeTab: ProjectTab;
  title: string;
  description: string;
  children: ReactNode;
}

export function ProjectShell({
  projectId,
  activeTab,
  title,
  description,
  children,
}: ProjectShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const encodedId = encodeURIComponent(projectId);

  const navItems: Array<{
    key: ProjectTab;
    label: string;
    href: string;
    icon: typeof GitBranch;
  }> = [
    {
      key: 'graph',
      label: 'Dependency Graph',
      href: `/projects/${encodedId}/graph`,
      icon: GitBranch,
    },
    {
      key: 'architecture',
      label: 'Architecture Overview',
      href: `/projects/${encodedId}/architecture`,
      icon: FolderTree,
    },
    {
      key: 'circular',
      label: 'Circular Dependencies',
      href: `/projects/${encodedId}/circular-dependencies`,
      icon: RefreshCw,
    },
    {
      key: 'impact',
      label: 'Change Impact',
      href: `/projects/${encodedId}/impact`,
      icon: Activity,
    },
    {
      key: 'statistics',
      label: 'Codebase Statistics',
      href: `/projects/${encodedId}/statistics`,
      icon: BarChart3,
    },
    {
      key: 'intelligence',
      label: 'Code Intelligence',
      href: `/projects/${encodedId}/intelligence`,
      icon: Cpu,
    },
    {
      key: 'ask',
      label: 'Ask CodeClarity',
      href: `/projects/${encodedId}/ask`,
      icon: Sparkles,
    },
  ];

  const shortProjectId =
    projectId.length > 12 ? `${projectId.slice(0, 8)}…` : projectId;

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0f17] text-slate-100 lg:flex-row">
      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0e131d] px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/30">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            CodeClarity
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="rounded-md border border-slate-800 bg-[#111724] p-1.5 text-slate-300 hover:text-white"
        >
          {mobileNavOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileNavOpen ? 'block' : 'hidden'
        } w-full shrink-0 border-b border-slate-800/90 bg-[#0e131d] lg:block lg:w-60 lg:border-b-0 lg:border-r`}
      >
        <div className="flex h-full flex-col justify-between p-3.5">
          <div className="space-y-5">
            <Link
              href="/"
              className="hidden items-center gap-2.5 px-2 pt-1 lg:flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/30">
                <Code2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-tight text-white">
                  CodeClarity
                </p>
                <p className="text-[11px] text-slate-500">Project Workspace</p>
              </div>
            </Link>

            <div className="space-y-1">
              <p className="px-2 pb-1 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Analysis
              </p>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30'
                        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-indigo-400' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-3.5">
            <div className="rounded-md border border-slate-800/90 bg-[#0b0f17] px-2.5 py-2">
              <p className="text-[11px] text-slate-500">Project ID</p>
              <p
                className="mt-0.5 truncate font-mono text-[11px] text-slate-300"
                title={projectId}
              >
                {projectId}
              </p>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
            >
              <Home className="h-3.5 w-3.5 text-slate-500" />
              Back to Home
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
          <header className="space-y-2 border-b border-slate-800/80 pb-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
            >
              <Link href="/" className="hover:text-slate-300">
                CodeClarity
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span>Projects</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-mono text-slate-400" title={projectId}>
                {shortProjectId}
              </span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-slate-200">{title}</span>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {title}
                </h1>
                <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                  {description}
                </p>
              </div>
              <Badge variant="violet" dot>
                Workspace Ready
              </Badge>
            </div>
          </header>

          <main>{children}</main>
          {activeTab !== 'ask' && <CodebaseAskBar projectId={projectId} />}
        </div>
      </div>
    </div>
  );
}
