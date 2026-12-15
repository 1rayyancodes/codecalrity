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
const SUPPORTED_EXTENSIONS = new Set(['.js', '.jsx', '.ts', '.tsx']);
const IGNORED_DIRECTORIES = new Set([
    'node_modules',
    '.git',
    'dist',
    'build',
    '.next',
]);
const MAX_SCANNED_FILES = 2000;
const MAX_FILE_SIZE_BYTES = 1 * 1024 * 1024;
let ScannerService = class ScannerService {
    prisma;
    uploadsRoot = path.resolve(process.cwd(), 'uploads');
    constructor(prisma) {
        this.prisma = prisma;
    }
    async scanProject(projectId) {
        const projectDir = this.resolveSafeProjectDir(projectId);
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true },
        });
        if (!project) {
            throw new NotFoundException(`Project "${projectId}" not found.`);
        }
        await this.assertDirectoryExists(projectDir, projectId);
        const scannedFiles = [];
        const countsByExtension = {
            '.js': 0,
            '.jsx': 0,
            '.ts': 0,
            '.tsx': 0,
        };
        const state = { totalFolders: 0 };
        await this.walkDirectory(projectDir, projectDir, scannedFiles, countsByExtension, state);
        await this.prisma.$transaction(async (tx) => {
            await tx.sourceFile.deleteMany({ where: { projectId } });
            if (scannedFiles.length > 0) {
                await tx.sourceFile.createMany({
                    data: scannedFiles.map((file) => ({
                        projectId,
                        filePath: file.filePath,
                        extension: file.extension,
                        content: file.content,
                    })),
                });
            }
            await tx.analysisResult.upsert({
                where: { projectId },
                update: {
                    totalFiles: scannedFiles.length,
                },
                create: {
                    projectId,
                    totalFiles: scannedFiles.length,
                },
            });
        });
        return {
            projectId,
            totalFiles: scannedFiles.length,
            countsByExtension,
            totalFolders: state.totalFolders,
            status: 'scanned',
        };
    }
    resolveSafeProjectDir(projectId) {
        if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
            throw new BadRequestException('Invalid projectId format.');
        }
        const projectDir = path.resolve(this.uploadsRoot, projectId);
        const normalizedRoot = `${this.uploadsRoot}${path.sep}`;
        if (!projectDir.startsWith(normalizedRoot)) {
            throw new BadRequestException('Invalid project directory path.');
        }
        return projectDir;
    }
    async assertDirectoryExists(projectDir, projectId) {
        try {
            const stats = await fs.stat(projectDir);
            if (!stats.isDirectory()) {
                throw new NotFoundException(`Extracted directory for project "${projectId}" not found.`);
            }
        }
        catch (error) {
            if (error instanceof NotFoundException) {
                throw error;
            }
            throw new NotFoundException(`Extracted directory for project "${projectId}" not found.`);
        }
    }
    async walkDirectory(rootDir, currentDir, scannedFiles, countsByExtension, state) {
        let entries;
        try {
            entries = await fs.readdir(currentDir, { withFileTypes: true });
        }
        catch {
            return;
        }
        const normalizedRoot = `${rootDir}${path.sep}`;
        for (const entry of entries) {
            if (entry.isSymbolicLink()) {
                continue;
            }
            const fullPath = path.resolve(currentDir, entry.name);
            if (!fullPath.startsWith(normalizedRoot)) {
                continue;
            }
            if (entry.isDirectory()) {
                if (IGNORED_DIRECTORIES.has(entry.name)) {
                    continue;
                }
                state.totalFolders += 1;
                await this.walkDirectory(rootDir, fullPath, scannedFiles, countsByExtension, state);
                continue;
            }
            if (!entry.isFile()) {
                continue;
            }
            const ext = path.extname(entry.name).toLowerCase();
            if (!SUPPORTED_EXTENSIONS.has(ext)) {
                continue;
            }
            if (scannedFiles.length >= MAX_SCANNED_FILES) {
                throw new BadRequestException(`Project exceeds maximum scannable file limit (${MAX_SCANNED_FILES}).`);
            }
            const content = await this.readFileSafely(fullPath);
            if (content === null) {
                continue;
            }
            const relativePath = path
                .relative(rootDir, fullPath)
                .split(path.sep)
                .join('/');
            scannedFiles.push({
                filePath: relativePath,
                extension: ext,
                content,
            });
            countsByExtension[ext] = (countsByExtension[ext] ?? 0) + 1;
        }
    }
    async readFileSafely(filePath) {
        try {
            const stats = await fs.lstat(filePath);
            if (stats.isSymbolicLink() || !stats.isFile()) {
                return null;
            }
            if (stats.size > MAX_FILE_SIZE_BYTES) {
                return null;
            }
            return await fs.readFile(filePath, 'utf8');
        }
        catch {
            return null;
        }
    }
};
ScannerService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ScannerService);
export { ScannerService };
//# sourceMappingURL=scanner.service.js.map