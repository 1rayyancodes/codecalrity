'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckCircle2, GitBranch, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getProjectCircularDependencies,
  type CircularDependenciesResponse,
} from '@/lib/api';

interface CircularDependenciesViewProps {
  projectId: string;
}

export default function CircularDependenciesView({
  projectId,
}: CircularDependenciesViewProps) {
  const [data, setData] = useState<CircularDependenciesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchCycles() {
      try {
        const result = await getProjectCircularDependencies(projectId);
        if (cancelled) return;
        setData(result);
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load circular dependencies.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchCycles();

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  if (loading) {
    return <LoadingState message="Checking for circular dependencies..." />;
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

  const totalCycles = data?.totalCycles ?? 0;

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-800 bg-[#0b0f17] text-indigo-400">
              <RefreshCw className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {totalCycles === 0
                  ? 'No Circular Dependencies'
                  : `${totalCycles} Circular Dependency ${totalCycles === 1 ? 'Group' : 'Groups'} Detected`}
              </p>
              <p className="text-xs text-slate-400">
                Computed using Tarjan&apos;s Strongly Connected Components
                algorithm
              </p>
            </div>
          </div>

          <Link
            href={`/projects/${encodeURIComponent(projectId)}/graph`}
            className={buttonClasses('secondary', 'sm')}
          >
            <GitBranch className="h-3.5 w-3.5" />
            Open in Graph
          </Link>
        </CardContent>
      </Card>

      {totalCycles === 0 ? (
        <Card className="border-emerald-500/20">
          <CardContent className="flex items-center gap-3 p-6">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-emerald-300">
                Clean dependency graph
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                No circular import cycles were found between source files in
                this project.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {data?.cycles.map((cycle, index) => (
            <Card key={cycle.id} className="border-rose-500/30">
              <CardHeader className="flex flex-row items-center justify-between gap-2">
                <CardTitle>Cycle Group #{index + 1}</CardTitle>
                <Badge variant="danger">{cycle.files.length} files</Badge>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div>
                  <p className="text-[11px] text-slate-500">Cycle Path</p>
                  <p className="mt-1 rounded-md border border-slate-800 bg-[#0b0f17] px-3 py-2 font-mono text-rose-200">
                    {cycle.cyclePath.join(' → ')}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-slate-500">Affected Files</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {cycle.files.map((file) => (
                      <Badge key={file} variant="neutral">
                        <span className="font-mono">{file}</span>
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
