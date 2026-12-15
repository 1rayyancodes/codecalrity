'use client';

import { useParams } from 'next/navigation';
import ArchitectureOverview from '@/components/ArchitectureOverview';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectArchitecturePage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="architecture"
      title="Architecture Overview"
      description="Inspect folder hierarchy, file-type distribution, and cross-folder dependencies."
    >
      <ArchitectureOverview projectId={projectId} />
    </ProjectShell>
  );
}
