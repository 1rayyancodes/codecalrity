'use client';

import { Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import DependencyGraph from '@/components/DependencyGraph';
import { ProjectShell } from '@/components/layout/ProjectShell';
import { LoadingState } from '@/components/ui/StateView';

function GraphContent({ projectId }: { projectId: string }) {
  const searchParams = useSearchParams();
  const fileId = searchParams.get('fileId') ?? undefined;
  const filePath = searchParams.get('filePath') ?? undefined;
  const rawLine = searchParams.get('line');
  const parsedLine = rawLine ? Number.parseInt(rawLine, 10) : NaN;
  const line = Number.isFinite(parsedLine) && parsedLine > 0 ? parsedLine : null;

  return (
    <DependencyGraph
      projectId={projectId}
      initialFileId={fileId}
      initialFilePath={filePath}
      initialLine={line}
    />
  );
}

export default function ProjectGraphPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="graph"
      title="Dependency Graph"
      description="Explore file-to-file imports, circular dependencies, and reverse change impact."
    >
      <Suspense fallback={<LoadingState message="Loading dependency graph..." />}>
        <GraphContent projectId={projectId} />
      </Suspense>
    </ProjectShell>
  );
}
