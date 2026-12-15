'use client';

import { useParams } from 'next/navigation';
import CircularDependenciesView from '@/components/CircularDependenciesView';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectCircularDependenciesPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="circular"
      title="Circular Dependencies"
      description="Identify strongly connected import cycles and inspect affected source files."
    >
      <CircularDependenciesView projectId={projectId} />
    </ProjectShell>
  );
}
