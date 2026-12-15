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
export declare class ProjectsService {
    private readonly prisma;
    private readonly uploadsRoot;
    constructor(prisma: PrismaService);
    listRecentProjects(search?: string): Promise<RecentProjectItem[]>;
    hideFromRecent(projectId: string): Promise<HideProjectResult>;
    deleteProjectPermanently(projectId: string): Promise<DeleteProjectResult>;
    private assertValidProjectId;
    private resolveSafeProjectDir;
}
