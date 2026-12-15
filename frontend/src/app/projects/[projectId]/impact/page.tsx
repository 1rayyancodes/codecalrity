'use client';

import { useParams } from 'next/navigation';
import ChangeImpactView from '@/components/ChangeImpactView';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectImpactPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="impact"
      title="Change Impact Analyzer"
      description="Select any source file to trace direct and indirect dependents across the codebase."
    >
      <ChangeImpactView projectId={projectId} />
    </ProjectShell>
  );
}
