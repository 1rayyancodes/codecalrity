'use client';

import { useParams } from 'next/navigation';
import CodeIntelligenceView from '@/components/CodeIntelligenceView';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectIntelligencePage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="intelligence"
      title="Code Intelligence"
      description="Static code health score, complexity, quality, and structural maintainability findings."
    >
      <CodeIntelligenceView projectId={projectId} />
    </ProjectShell>
  );
}
