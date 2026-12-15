var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { PrismaService } from '../database/prisma.service.js';
let ProjectsService = class ProjectsService {
    prisma;
    uploadsRoot = path.resolve(process.cwd(), 'uploads');
    constructor(prisma) {
        this.prisma = prisma;
    }
    async listRecentProjects(search) {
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
            const hasAnalysisMetrics = hasAnalysis &&
                ((project.analysis?.totalImports ?? 0) > 0 ||
                    (project.analysis?.totalExports ?? 0) > 0 ||
                    project._count.dependencies > 0);
            const status = hasAnalysisMetrics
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
    async hideFromRecent(projectId) {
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
    async deleteProjectPermanently(projectId) {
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
        await fs.rm(projectDir, { recursive: true, force: true });
        return {
            projectId,
            deleted: true,
            message: 'Project and all associated data permanently deleted.',
        };
    }
    assertValidProjectId(projectId) {
        if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
            throw new BadRequestException('Invalid projectId format.');
        }
    }
    resolveSafeProjectDir(projectId) {
        this.assertValidProjectId(projectId);
        const projectDir = path.resolve(this.uploadsRoot, projectId);
        const normalizedRoot = `${this.uploadsRoot}${path.sep}`;
        if (!projectDir.startsWith(normalizedRoot)) {
            throw new BadRequestException('Invalid project directory path.');
        }
        return projectDir;
    }
};
ProjectsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ProjectsService);
export { ProjectsService };
//# sourceMappingURL=projects.service.js.map