import { PrismaService } from '../database/prisma.service.js';
export interface UploadProjectResult {
    projectId: string;
    projectName: string;
    status: 'uploaded';
    extractedFiles: number;
}
export declare class UploadService {
    private readonly prisma;
    private readonly uploadsRoot;
    constructor(prisma: PrismaService);
    handleZipUpload(file: Express.Multer.File, requestedName?: string, description?: string): Promise<UploadProjectResult>;
    private resolveProjectName;
    private verifyZipMagicBytes;
    private extractSafely;
    private hasIgnoredDirectory;
    private resolveSafePath;
    private safeRemoveFile;
    private safeRemoveDir;
}
