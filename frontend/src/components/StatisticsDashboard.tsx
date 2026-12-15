'use client';

import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getProjectStatistics,
  type ProjectStatisticsResponse,
} from '@/lib/api';

interface StatisticsDashboardProps {
  projectId: string;
}

export default function StatisticsDashboard({
  projectId,
}: StatisticsDashboardProps) {
  const [data, setData] = useState<ProjectStatisticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchStatistics() {
      try {
        const result = await getProjectStatistics(projectId);
        if (cancelled) return;
        setData(result);
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load codebase statistics.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchStatistics();

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  const extensionRows = useMemo(() => {
    if (!data || data.totalFiles === 0) return [];
    return Object.entries(data.extensionCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([ext, count]) => ({
        ext,
        count,
        percentage: Math.round((count / data.totalFiles) * 100),
      }));
  }, [data]);

  if (loading) {
    return <LoadingState message="Loading codebase statistics..." />;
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

  if (!data || data.totalFiles === 0) {
    return (
      <EmptyState
        title="No scanned source files found"
        description="Run a scan and dependency analysis on this project to view statistics."
      />
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-2 py-3">
          <p className="text-sm font-semibold text-white">{data.projectName}</p>
          {!data.hasAnalysisResult && (
            <Badge variant="warning">Analysis not run yet</Badge>
          )}
        </CardContent>
      </Card>

      {/* Compact Metric Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Source Files</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalFiles}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Folders</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalFolders}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Dependencies</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalDependencies}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Total Imports</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalImports}
            </p>
          </CardContent>
        </Card>

        <Card className="col-span-2 lg:col-span-1">
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Total Exports</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalExports}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* File-Type Distribution Chart */}
      <Card>
        <CardHeader>
          <CardTitle>File-Type Distribution</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {extensionRows.map((row) => (
            <div key={row.ext} className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-medium text-slate-200">
                  {row.ext}
                </span>
                <span className="text-slate-400">
                  {row.count} files ({row.percentage}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: `${row.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Top Imported & Outgoing Files */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Most-Imported Files</CardTitle>
          </CardHeader>
          <CardContent>
            {data.topImportedFiles.length === 0 ? (
              <p className="text-xs text-slate-400">
                No incoming dependencies recorded.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/70">
                {data.topImportedFiles.map((file) => (
                  <li
                    key={file.id}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-mono text-slate-200">
                        {file.filePath}
                      </span>
                      <Badge variant="neutral">{file.extension}</Badge>
                    </div>
                    <Badge variant="violet">{file.count}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 Most Outgoing Dependencies</CardTitle>
          </CardHeader>
          <CardContent>
            {data.topOutgoingFiles.length === 0 ? (
              <p className="text-xs text-slate-400">
                No outgoing dependencies recorded.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/70">
                {data.topOutgoingFiles.map((file) => (
                  <li
                    key={file.id}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-mono text-slate-200">
                        {file.filePath}
                      </span>
                      <Badge variant="neutral">{file.extension}</Badge>
                    </div>
                    <Badge variant="cyan">{file.count}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
