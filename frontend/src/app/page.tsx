'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Code2,
  Cpu,
  FileCode2,
  FolderTree,
  GitBranch,
  Layers,
  RefreshCw,
  Upload,
} from 'lucide-react';
import { ProjectUploadCard } from '@/components/ProjectUploadCard';
import { RecentProjectsSection } from '@/components/RecentProjectsSection';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { getBackendHealth } from '@/lib/api';

const FEATURES = [
  {
    code: '01',
    title: 'Dependency Graph',
    description:
      'Visualize source files and their resolved dependencies through an interactive graph.',
    icon: GitBranch,
    accent: 'text-[#4F8CFF]',
    isNew: false,
  },
  {
    code: '02',
    title: 'Architecture Overview',
    description:
      'Explore project folders, file hierarchy, file-type distribution, and folder dependencies.',
    icon: FolderTree,
    accent: 'text-[#8B7CFF]',
    isNew: false,
  },
  {
    code: '03',
    title: 'Circular Dependencies',
    description:
      'Detect dependency cycles and highlight affected files.',
    icon: RefreshCw,
    accent: 'text-[#4F8CFF]',
    isNew: false,
  },
  {
    code: '04',
    title: 'Change Impact Analysis',
    description:
      'Identify direct and indirect dependent files that may be affected by changes.',
    icon: Activity,
    accent: 'text-[#8B7CFF]',
    isNew: false,
  },
  {
    code: '05',
    title: 'Codebase Statistics',
    description:
      'Display project metrics, file-type distribution, dependency counts, and import/export statistics.',
    icon: BarChart3,
    accent: 'text-[#4F8CFF]',
    isNew: false,
  },
  {
    code: '06',
    title: 'Code Intelligence',
    description:
      'Surface-level static analysis for deeply nested conditions, excessive loops, long and complex functions, unused variables/imports, empty functions, TODO/FIXME comments, large files, and structural/dependency issues to improve maintainability.',
    icon: Cpu,
    accent: 'text-[#8B7CFF]',
    isNew: true,
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Upload',
    description:
      'Upload your project as a ZIP archive with automatic path-traversal checks and artifact filtering.',
    icon: Upload,
  },
  {
    step: '02',
    title: 'Analyze',
    description:
      'CodeClarity scans .js, .jsx, .ts, and .tsx source files, parses AST imports, and runs Code Intelligence.',
    icon: FileCode2,
  },
  {
    step: '03',
    title: 'Explore',
    description:
      'Explore interactive dependency graphs, folder architecture, statistics, and Code Intelligence findings.',
    icon: Layers,
  },
];

export default function Home() {
  useEffect(() => {
    void getBackendHealth().catch(() => undefined);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#000000] text-[#F1F5F9]">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E293B] bg-[#000000]/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#8B7CFF]/40 bg-[#131C2B] text-[#8B7CFF]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#F1F5F9]">
              CodeClarity
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[#94A3B8] sm:flex">
            <a
              href="#features"
              className="transition-colors hover:text-[#F1F5F9]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#F1F5F9]"
            >
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#workspace"
              className={buttonClasses(
                'secondary',
                'sm',
                'border-[#22304A] bg-[#131C2B] text-[#F1F5F9] hover:border-[#4F8CFF]/60 hover:bg-[#182235]',
              )}
            >
              Recent Projects
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[#1E293B] bg-[#000000] py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            {/* Left: Introduction */}
            <div className="space-y-5 lg:col-span-6">
              <h1 className="text-3xl font-semibold tracking-tight text-[#F1F5F9] sm:text-4xl sm:leading-[1.15]">
                Understand Your Codebase. See Beyond the Code.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#94A3B8]">
                CodeClarity analyzes your project structure, visualizes
                dependencies and reveals code-quality insights to help you
                understand and maintain your codebase.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#features"
                  className={buttonClasses(
                    'secondary',
                    'md',
                    'border-[#22304A] bg-[#131C2B] text-[#F1F5F9] hover:border-[#4F8CFF]/60 hover:bg-[#182235]',
                  )}
                >
                  Explore Capabilities
                </a>
                <a
                  href="#workspace"
                  className={buttonClasses(
                    'ghost',
                    'md',
                    'text-[#94A3B8] hover:text-[#F1F5F9]',
                  )}
                >
                  Recent Projects →
                </a>
              </div>
            </div>

            {/* Right: Functional ZIP Upload */}
            <div id="upload-project" className="lg:col-span-6">
              <ProjectUploadCard />
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          id="features"
          className="border-b border-[#1E293B] bg-[#000000] py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#4F8CFF]">
                  Static Analysis Suite
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-[#F1F5F9] sm:text-xl">
                  Core Capabilities
                </h2>
                <p className="text-xs text-[#94A3B8] sm:text-sm">
                  Six integrated analysis views built from your project&apos;s
                  AST and dependency graph.
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#94A3B8]">
                06 MODULES · AST + GRAPH
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    className={`h-full transition-colors duration-150 ${
                      feature.isNew
                        ? 'border-[#8B7CFF]/50 bg-[#131C2B] hover:border-[#8B7CFF]'
                        : 'border-[#22304A] bg-[#131C2B] hover:border-[#4F8CFF]/60'
                    }`}
                  >
                    <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-md border border-[#22304A] bg-[#090D16] ${feature.accent}`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex items-center gap-2">
                            {feature.isNew && (
                              <Badge variant="violet">NEW</Badge>
                            )}
                            <span className="font-mono text-[11px] text-[#94A3B8]">
                              {feature.code}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-sm font-semibold text-[#F1F5F9]">
                          {feature.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#94A3B8]">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-b border-[#1E293B] bg-[#000000] py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B7CFF]">
                Analysis Pipeline
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-[#F1F5F9] sm:text-xl">
                How It Works
              </h2>
              <p className="text-xs text-[#94A3B8] sm:text-sm">
                One upload triggers scanning, dependency analysis, and Code
                Intelligence automatically.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {HOW_IT_WORKS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="relative flex">
                    <Card className="w-full border-[#22304A] bg-[#131C2B]">
                      <CardContent className="space-y-3 p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-[#8B7CFF]">
                            STEP {item.step}
                          </span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#22304A] bg-[#090D16] text-[#4F8CFF]">
                            <Icon className="h-4 w-4" />
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-[#F1F5F9]">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#94A3B8]">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                    {idx < HOW_IT_WORKS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="hidden items-center px-1 text-[#4F8CFF] md:flex"
                      >
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recent Projects */}
        <div className="border-b border-[#1E293B]">
          <RecentProjectsSection />
        </div>
      </main>

      {/* Technical Footer */}
      <footer className="bg-[#000000] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5 text-xs text-[#94A3B8]">
            <span className="flex h-6 w-6 items-center justify-center rounded border border-[#22304A] bg-[#131C2B] text-[#8B7CFF]">
              <Code2 className="h-3.5 w-3.5" />
            </span>
            <span className="font-semibold text-[#F1F5F9]">CodeClarity</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#94A3B8]">
            <a
              href="#workspace"
              className="transition-colors hover:text-[#F1F5F9]"
            >
              Recent Projects
            </a>
            <a
              href="#features"
              className="transition-colors hover:text-[#F1F5F9]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#F1F5F9]"
            >
              How It Works
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
