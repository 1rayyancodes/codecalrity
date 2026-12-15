'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Activity, GitBranch } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button, buttonClasses } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getChangeImpact,
  getProjectGraph,
  type ChangeImpactResponse,
  type GraphNodeData,
} from '@/lib/api';

interface ChangeImpactViewProps {
  projectId: string;
}

export default function ChangeImpactView({ projectId }: ChangeImpactViewProps) {
  const [files, setFiles] = useState<GraphNodeData[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<string>('');
  const [loadingFiles, setLoadingFiles] = useState(true);
  const [filesError, setFilesError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [impact, setImpact] = useState<ChangeImpactResponse | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [impactError, setImpactError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchFiles() {
      try {
        const graph = await getProjectGraph(projectId);
        if (cancelled) return;
        setFiles(graph.nodes);
        if (graph.nodes.length > 0) {
          setSelectedFileId((prev) => prev || graph.nodes[0].id);
        }
        setFilesError(null);
      } catch (err) {
        if (!cancelled) {
          setFilesError(
            err instanceof Error
              ? err.message
              : 'Failed to load project source files.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingFiles(false);
        }
      }
    }

    void fetchFiles();

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  const handleAnalyze = async () => {
    if (!selectedFileId || analyzing) return;
    setAnalyzing(true);
    setImpactError(null);
    try {
      const result = await getChangeImpact(projectId, selectedFileId);
      setImpact(result);
    } catch (err) {
      setImpactError(
        err instanceof Error
          ? err.message
          : 'Failed to analyze change impact.',
      );
      setImpact(null);
    } finally {
      setAnalyzing(false);
    }
  };

  if (loadingFiles) {
    return <LoadingState message="Loading project files..." />;
  }

  if (filesError) {
    return (
      <ErrorState
        message={filesError}
        onRetry={() => {
          setLoadingFiles(true);
          setFilesError(null);
          setReloadKey((prev) => prev + 1);
        }}
      />
    );
  }

  if (files.length === 0) {
    return (
      <EmptyState
        title="No source files found"
        description="Run a scan and analysis on this project before running change impact."
      />
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <label
              htmlFor="impact-file-select"
              className="block text-xs font-medium text-slate-300"
            >
              Select Source File to Modify
            </label>
            <select
              id="impact-file-select"
              value={selectedFileId}
              onChange={(e) => setSelectedFileId(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-700/80 bg-[#0b0f17] px-3 font-mono text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {files.map((file) => (
                <option key={file.id} value={file.id}>
                  {file.filePath} ({file.extension})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="primary"
              size="md"
              disabled={!selectedFileId || analyzing}
              onClick={() => void handleAnalyze()}
            >
              <Activity className="h-4 w-4" />
              {analyzing ? 'Analyzing...' : 'Analyze Change Impact'}
            </Button>
            {impact && (
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => {
                  setImpact(null);
                  setImpactError(null);
                }}
              >
                Clear
              </Button>
            )}
            <Link
              href={
                selectedFileId
                  ? `/projects/${encodeURIComponent(projectId)}/graph?fileId=${encodeURIComponent(impact?.selectedFile.id || selectedFileId)}`
                  : `/projects/${encodeURIComponent(projectId)}/graph`
              }
              className={buttonClasses('secondary', 'md')}
            >
              <GitBranch className="h-4 w-4" />
              Graph View
            </Link>
          </div>
        </CardContent>
      </Card>

      {impactError && (
        <ErrorState message={impactError} onRetry={() => void handleAnalyze()} />
      )}

      {!impact && !impactError && (
        <EmptyState
          title="Select a file to analyze"
          description="Choose a source file above and click Analyze Change Impact to see all direct and indirect dependents."
        />
      )}

      {impact && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <Card className="border-indigo-500/30 sm:col-span-2">
              <CardContent className="p-4">
                <p className="text-xs text-indigo-300">Selected File</p>
                <p className="mt-1 truncate font-mono text-sm font-semibold text-white">
                  {impact.selectedFile.filePath}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-slate-400">Direct Dependents</p>
                <p className="mt-1 text-2xl font-semibold text-orange-300">
                  {impact.directDependents.length}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-slate-400">Total Impacted</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {impact.totalImpactedFiles}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Direct Dependents (d = 1)</CardTitle>
                <Badge variant="warning">
                  {impact.directDependents.length}
                </Badge>
              </CardHeader>
              <CardContent>
                {impact.directDependents.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No files directly import this file.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-800/70">
                    {impact.directDependents.map((file) => (
                      <li
                        key={file.id}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <span className="truncate font-mono text-slate-200">
                          {file.filePath}
                        </span>
                        <Badge variant="neutral">{file.extension}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Indirect Dependents (d ≥ 2)</CardTitle>
                <Badge variant="cyan">
                  {impact.indirectDependents.length}
                </Badge>
              </CardHeader>
              <CardContent>
                {impact.indirectDependents.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No indirect dependents found.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-800/70">
                    {impact.indirectDependents.map((file) => (
                      <li
                        key={file.id}
                        className="flex items-center justify-between py-2.5 text-xs"
                      >
                        <span className="truncate font-mono text-slate-200">
                          {file.filePath}
                        </span>
                        <Badge variant="neutral">d={file.distance}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
