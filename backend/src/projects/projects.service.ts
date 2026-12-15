import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { PrismaService } from '../database/prisma.service.js';

export type ProjectStatus = 'uploaded' | 'scanned' | 'analyzed';

export interface RecentProjectItem {
  id: string;
  name: string;
  createdAt: string;
  lastAnalyzedAt: string | null;
  totalFiles: number;
  status: ProjectStatus;
}

export interface HideProjectResult {
  projectId: string;
  hidden: boolean;
  message: string;
}

export interface DeleteProjectResult {
  projectId: string;
  deleted: boolean;
  message: string;
}

@Injectable()
export class ProjectsService {
  private readonly uploadsRoot = path.resolve(process.cwd(), 'uploads');

  constructor(private readonly prisma: PrismaService) {}

  async listRecentProjects(search?: string): Promise<RecentProjectItem[]> {
    const trimmedSearch = search?.trim();

    const projects = await this.prisma.project.findMany({
      where: {
        hiddenFromRecent: false,
        ...(trimmedSearch
          ? {
              name: {
                contains: trimmedSearch,
                mode: 'insensitive',
              },
            }
          : {}),
      },
      include: {
        analysis: {
          select: {
            totalFiles: true,
            totalImports: true,
            totalExports: true,
            createdAt: true,
          },
        },
        _count: {
          select: {
            files: true,
            dependencies: true,
          },
        },
      },
      orderBy: [{ updatedAt: 'desc' }, { createdAt: 'desc' }],
    });

    return projects
      .map((project) => {
        const hasAnalysis = project.analysis !== null;
        const hasFiles = project._count.files > 0;
        const hasAnalysisMetrics =
          hasAnalysis &&
          ((project.analysis?.totalImports ?? 0) > 0 ||
            (project.analysis?.totalExports ?? 0) > 0 ||
            project._count.dependencies > 0);

        const status: ProjectStatus = hasAnalysisMetrics
          ? 'analyzed'
          : hasFiles || hasAnalysis
            ? 'scanned'
            : 'uploaded';

        const lastAnalyzedAt = project.analysis
          ? project.updatedAt.toISOString()
          : null;

        return {
          id: project.id,
          name: project.name,
          createdAt: project.createdAt.toISOString(),
          lastAnalyzedAt,
          totalFiles: project.analysis?.totalFiles ?? project._count.files,
          status,
        };
      })
      .sort((a, b) => {
        const dateA = new Date(a.lastAnalyzedAt ?? a.createdAt).getTime();
        const dateB = new Date(b.lastAnalyzedAt ?? b.createdAt).getTime();
        return dateB - dateA;
      });
  }

  async hideFromRecent(projectId: string): Promise<HideProjectResult> {
    this.assertValidProjectId(projectId);

    const existing = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!existing) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    await this.prisma.project.update({
      where: { id: projectId },
      data: { hiddenFromRecent: true },
    });

    return {
      projectId,
      hidden: true,
      message: 'Project removed from Recent Projects.',
    };
  }

  async deleteProjectPermanently(
    projectId: string,
  ): Promise<DeleteProjectResult> {
    const projectDir = this.resolveSafeProjectDir(projectId);

    await this.prisma.$transaction(async (tx) => {
      const existing = await tx.project.findUnique({
        where: { id: projectId },
        select: { id: true },
      });
      if (!existing) {
        throw new NotFoundException(`Project "${projectId}" not found.`);
      }

      await tx.project.delete({
        where: { id: projectId },
      });
    });

    // Remove extracted files from disk after database deletion succeeds
    await fs.rm(projectDir, { recursive: true, force: true });

    return {
      projectId,
      deleted: true,
      message: 'Project and all associated data permanently deleted.',
    };
  }

  private assertValidProjectId(projectId: string): void {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }
  }

  private resolveSafeProjectDir(projectId: string): string {
    this.assertValidProjectId(projectId);
    const projectDir = path.resolve(this.uploadsRoot, projectId);
    const normalizedRoot = `${this.uploadsRoot}${path.sep}`;
    if (!projectDir.startsWith(normalizedRoot)) {
      throw new BadRequestException('Invalid project directory path.');
    }
    return projectDir;
  }
}
