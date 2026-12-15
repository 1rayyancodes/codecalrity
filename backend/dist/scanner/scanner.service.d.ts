import { PrismaService } from '../database/prisma.service.js';
export interface ScanProjectResult {
    projectId: string;
    totalFiles: number;
    countsByExtension: Record<string, number>;
    totalFolders: number;
    status: 'scanned';
}
export declare class ScannerService {
    private readonly prisma;
    private readonly uploadsRoot;
    constructor(prisma: PrismaService);
    scanProject(projectId: string): Promise<ScanProjectResult>;
    private resolveSafeProjectDir;
    private assertDirectoryExists;
    private walkDirectory;
    private readFileSafely;
}
