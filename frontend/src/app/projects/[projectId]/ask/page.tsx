'use client';

import { useParams } from 'next/navigation';
import { CodebaseAskBar } from '@/components/CodebaseAskBar';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectAskPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="ask"
      title="Ask CodeClarity"
      description="Ask Gemini questions about this project's files, architecture, dependencies, and findings."
    >
      <CodebaseAskBar projectId={projectId} mode="page" />
    </ProjectShell>
  );
}
