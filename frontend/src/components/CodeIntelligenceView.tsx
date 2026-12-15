'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Cpu, GitBranch, Info, RefreshCw } from 'lucide-react';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getProjectGraph,
  getProjectIntelligence,
  runProjectIntelligence,
  type CodeIntelligenceReportResponse,
  type IntelligenceCategory,
  type IntelligenceSeverity,
} from '@/lib/api';

interface CodeIntelligenceViewProps {
  projectId: string;
}

const SEVERITY_BADGE: Record<IntelligenceSeverity, BadgeVariant> = {
  High: 'danger',
  Medium: 'warning',
  Low: 'cyan',
};

const CATEGORY_LABEL: Record<IntelligenceCategory, string> = {
  complexity: 'Code Complexity',
  quality: 'Code Quality',
  structure: 'Code Structure',
};

function getScoreBadge(score: number): { label: string; variant: BadgeVariant } {
  if (score >= 85) return { label: 'Healthy', variant: 'success' };
  if (score >= 65) return { label: 'Moderate', variant: 'warning' };
  return { label: 'Needs Attention', variant: 'danger' };
}

export default function CodeIntelligenceView({
  projectId,
}: CodeIntelligenceViewProps) {
  const [data, setData] = useState<CodeIntelligenceReportResponse | null>(null);
  const [fileIdByPath, setFileIdByPath] = useState<Map<string, string>>(
    () => new Map(),
  );
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [categoryFilter, setCategoryFilter] = useState<
    'all' | IntelligenceCategory
  >('all');
  const [severityFilter, setSeverityFilter] = useState<
    'all' | IntelligenceSeverity
  >('all');

  useEffect(() => {
    let cancelled = false;

    async function fetchReport() {
      try {
        const [intelResult, graphResult] = await Promise.allSettled([
          getProjectIntelligence(projectId),
          getProjectGraph(projectId),
        ]);
        if (cancelled) return;

        if (graphResult.status === 'fulfilled') {
          const map = new Map<string, string>();
          for (const node of graphResult.value.nodes) {
            map.set(node.filePath.replace(/\\/g, '/').replace(/^\.\//, ''), node.id);
          }
          setFileIdByPath(map);
        }

        if (intelResult.status === 'fulfilled') {
          setData(intelResult.value);
          setError(null);
        } else {
          setError(
            intelResult.reason instanceof Error
              ? intelResult.reason.message
              : 'Failed to load Code Intelligence report.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchReport();

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  const handleRefreshAnalysis = async () => {
    if (refreshing) return;
    setRefreshing(true);
    setError(null);
    try {
      const updated = await runProjectIntelligence(projectId);
      setData(updated);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to run Code Intelligence analysis.',
      );
    } finally {
      setRefreshing(false);
    }
  };

  const filteredFindings = useMemo(() => {
    if (!data) return [];
    return data.findings.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (severityFilter !== 'all' && item.severity !== severityFilter) {
        return false;
      }
      return true;
    });
  }, [data, categoryFilter, severityFilter]);

  if (loading) {
    return <LoadingState message="Loading Code Intelligence report..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          setLoading(true);
          setError(null);
          setReloadKey((prev) => prev + 1);
        }}
      />
    );
  }

  if (!data) {
    return (
      <EmptyState
        title="No Code Intelligence data"
        description="Run project analysis to generate Code Intelligence findings."
      />
    );
  }

  if (!data.hasReport) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-indigo-400">
            <Cpu className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-200">
              Code Intelligence report not generated yet
            </p>
            <p className="max-w-md text-xs text-slate-400">
              Generate static maintainability findings from your already-scanned
              source files and dependency results.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={refreshing}
            onClick={() => void handleRefreshAnalysis()}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
            />
            {refreshing ? 'Analyzing...' : 'Run Code Intelligence'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  const scoreMeta = getScoreBadge(data.healthScore);

  return (
    <div className="space-y-4">
      {/* Header Summary Bar */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-800 bg-[#0b0f17] text-indigo-400">
              <Cpu className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {data.projectName}
              </p>
              <p className="text-xs text-slate-400">
                Maintainability &amp; structural analysis from existing AST and
                dependency records
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={refreshing}
              onClick={() => void handleRefreshAnalysis()}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
              />
              {refreshing ? 'Refreshing...' : 'Re-run Intelligence'}
            </Button>
            <Link
              href={`/projects/${encodeURIComponent(projectId)}/graph`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#161e2e] px-3 text-xs font-medium text-slate-200 hover:bg-[#1c263a]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Dependency Graph
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Score & Severity Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Card className="col-span-2 lg:col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400">Code Health Score</p>
              <Badge variant={scoreMeta.variant}>{scoreMeta.label}</Badge>
            </div>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.healthScore}
              <span className="text-xs font-normal text-slate-500"> / 100</span>
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-500"
                style={{ width: `${data.healthScore}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Total Issues</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalIssues}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-rose-400">High Severity</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.severityCounts.High}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-amber-400">Medium Severity</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.severityCounts.Medium}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-cyan-400">Low Severity</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.severityCounts.Low}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown + Scoring Transparency */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-slate-800 bg-[#0b0f17] p-3">
              <p className="text-xs text-slate-400">Code Complexity</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {data.categoryCounts.complexity}
              </p>
            </div>
            <div className="rounded-md border border-slate-800 bg-[#0b0f17] p-3">
              <p className="text-xs text-slate-400">Code Quality</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {data.categoryCounts.quality}
              </p>
            </div>
            <div className="rounded-md border border-slate-800 bg-[#0b0f17] p-3">
              <p className="text-xs text-slate-400">Code Structure</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {data.categoryCounts.structure}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Info className="h-4 w-4 text-slate-400" />
            <CardTitle>Scoring Formula</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs leading-relaxed text-slate-400">
              {data.scoringFormula}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Findings List */}
      <Card>
        <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <CardTitle>
            Detected Issues ({filteredFindings.length})
          </CardTitle>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(
                  e.target.value as 'all' | IntelligenceCategory,
                )
              }
              className="h-8 rounded-md border border-slate-700/80 bg-[#0b0f17] px-2.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Categories</option>
              <option value="complexity">Code Complexity</option>
              <option value="quality">Code Quality</option>
              <option value="structure">Code Structure</option>
            </select>

            <select
              aria-label="Filter by severity"
              value={severityFilter}
              onChange={(e) =>
                setSeverityFilter(
                  e.target.value as 'all' | IntelligenceSeverity,
                )
              }
              className="h-8 rounded-md border border-slate-700/80 bg-[#0b0f17] px-2.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </CardHeader>

        <CardContent>
          {data.totalIssues === 0 ? (
            <div className="flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="text-sm font-medium text-emerald-300">
                  No maintainability issues detected
                </p>
                <p className="text-xs text-slate-400">
                  All scanned source files passed Code Intelligence thresholds.
                </p>
              </div>
            </div>
          ) : filteredFindings.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-400">
              No findings match the selected category or severity filters.
            </p>
          ) : (
            <div className="space-y-3">
              {filteredFindings.map((finding) => (
                <div
                  key={finding.id}
                  className="space-y-2.5 rounded-lg border border-slate-800 bg-[#0b0f17] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-semibold text-white">
                          {finding.title}
                        </h4>
                        <Badge variant={SEVERITY_BADGE[finding.severity]}>
                          {finding.severity}
                        </Badge>
                        <Badge variant="neutral">
                          {CATEGORY_LABEL[finding.category]}
                        </Badge>
                      </div>
                      <p className="font-mono text-xs text-indigo-300">
                        {finding.filePath}
                        {finding.lineNumber !== null
                          ? `:${finding.lineNumber}`
                          : ''}
                      </p>
                    </div>

                    <Link
                      href={(() => {
                        const normalizedPath = finding.filePath
                          .replace(/\\/g, '/')
                          .replace(/^\.\//, '');
                        const matchedId = fileIdByPath.get(normalizedPath);
                        const params = new URLSearchParams();
                        if (matchedId) {
                          params.set('fileId', matchedId);
                        } else {
                          params.set('filePath', normalizedPath);
                        }
                        if (finding.lineNumber !== null) {
                          params.set('line', String(finding.lineNumber));
                        }
                        return `/projects/${encodeURIComponent(projectId)}/graph?${params.toString()}`;
                      })()}
                      className="text-xs font-medium text-slate-400 hover:text-white"
                    >
                      View in Graph →
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 pt-1 text-xs md:grid-cols-3">
                    <div className="rounded-md border border-slate-800/80 bg-[#111724] p-2.5">
                      <p className="font-medium text-slate-300">Why detected</p>
                      <p className="mt-1 leading-relaxed text-slate-400">
                        {finding.explanation}
                      </p>
                    </div>
                    <div className="rounded-md border border-slate-800/80 bg-[#111724] p-2.5">
                      <p className="font-medium text-slate-300">
                        Maintainability impact
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-400">
                        {finding.impact}
                      </p>
                    </div>
                    <div className="rounded-md border border-slate-800/80 bg-[#111724] p-2.5">
                      <p className="font-medium text-slate-300">Suggestion</p>
                      <p className="mt-1 leading-relaxed text-slate-400">
                        {finding.suggestion}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
