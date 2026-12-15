'use client';

import { useParams } from 'next/navigation';
import StatisticsDashboard from '@/components/StatisticsDashboard';
import { ProjectShell } from '@/components/layout/ProjectShell';

export default function ProjectStatisticsPage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params?.projectId ?? '';

  return (
    <ProjectShell
      projectId={projectId}
      activeTab="statistics"
      title="Codebase Statistics"
      description="Review project-level file metrics, extension distribution, and top dependency hubs."
    >
      <StatisticsDashboard projectId={projectId} />
    </ProjectShell>
  );
}
