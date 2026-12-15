import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
const MAX_FILE_SIZE_BYTES = 1 * 1024 * 1024; // 1 MB per source file

interface ScannedSourceFile {
  filePath: string;
  extension: string;
  content: string;
}

export interface ScanProjectResult {
  projectId: string;
  totalFiles: number;
  countsByExtension: Record<string, number>;
  totalFolders: number;
  status: 'scanned';
}

@Injectable()
export class ScannerService {
  private readonly uploadsRoot = path.resolve(process.cwd(), 'uploads');

  constructor(private readonly prisma: PrismaService) {}

  async scanProject(projectId: string): Promise<ScanProjectResult> {
    const projectDir = this.resolveSafeProjectDir(projectId);

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    await this.assertDirectoryExists(projectDir, projectId);

    const scannedFiles: ScannedSourceFile[] = [];
    const countsByExtension: Record<string, number> = {
      '.js': 0,
      '.jsx': 0,
      '.ts': 0,
      '.tsx': 0,
    };
    const state = { totalFolders: 0 };

    await this.walkDirectory(
      projectDir,
      projectDir,
      scannedFiles,
      countsByExtension,
      state,
    );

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

  private resolveSafeProjectDir(projectId: string): string {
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

  private async assertDirectoryExists(
    projectDir: string,
    projectId: string,
  ): Promise<void> {
    try {
      const stats = await fs.stat(projectDir);
      if (!stats.isDirectory()) {
        throw new NotFoundException(
          `Extracted directory for project "${projectId}" not found.`,
        );
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(
        `Extracted directory for project "${projectId}" not found.`,
      );
    }
  }

  private async walkDirectory(
    rootDir: string,
    currentDir: string,
    scannedFiles: ScannedSourceFile[],
    countsByExtension: Record<string, number>,
    state: { totalFolders: number },
  ): Promise<void> {
    let entries;
    try {
      entries = await fs.readdir(currentDir, { withFileTypes: true });
    } catch {
      // Skip unreadable directories gracefully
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
        await this.walkDirectory(
          rootDir,
          fullPath,
          scannedFiles,
          countsByExtension,
          state,
        );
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
        throw new BadRequestException(
          `Project exceeds maximum scannable file limit (${MAX_SCANNED_FILES}).`,
        );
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

  private async readFileSafely(filePath: string): Promise<string | null> {
    try {
      const stats = await fs.lstat(filePath);
      if (stats.isSymbolicLink() || !stats.isFile()) {
        return null;
      }
      if (stats.size > MAX_FILE_SIZE_BYTES) {
        return null;
      }
      return await fs.readFile(filePath, 'utf8');
    } catch {
      return null;
    }
  }
}
