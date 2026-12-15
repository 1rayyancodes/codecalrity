import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import AdmZip from 'adm-zip';
import { randomUUID } from 'node:crypto';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { PrismaService } from '../database/prisma.service.js';

const MAX_EXTRACTED_FILES = 2000;
const MAX_UNCOMPRESSED_BYTES = 200 * 1024 * 1024; // 200 MB
const IGNORED_DIRECTORIES = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
]);

export interface UploadProjectResult {
  projectId: string;
  projectName: string;
  status: 'uploaded';
  extractedFiles: number;
}

@Injectable()
export class UploadService {
  private readonly uploadsRoot = path.resolve(process.cwd(), 'uploads');

  constructor(private readonly prisma: PrismaService) {}

  async handleZipUpload(
    file: Express.Multer.File,
    requestedName?: string,
    description?: string,
  ): Promise<UploadProjectResult> {
    const projectId = randomUUID();
    const projectDir = path.resolve(this.uploadsRoot, projectId);
    const projectName = this.resolveProjectName(
      requestedName,
      file.originalname,
    );

    try {
      await this.verifyZipMagicBytes(file.path);
      const extractedFiles = await this.extractSafely(file.path, projectDir);

      const project = await this.prisma.project.create({
        data: {
          id: projectId,
          name: projectName,
          description: description?.trim() || null,
        },
      });

      return {
        projectId: project.id,
        projectName: project.name,
        status: 'uploaded',
        extractedFiles,
      };
    } catch (error) {
      await this.safeRemoveDir(projectDir);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'Failed to process uploaded project archive.',
      );
    } finally {
      await this.safeRemoveFile(file.path);
    }
  }

  private resolveProjectName(
    requestedName: string | undefined,
    originalFilename: string,
  ): string {
    const trimmed = requestedName?.trim();
    if (trimmed) {
      return trimmed;
    }
    const baseName = path.basename(originalFilename, path.extname(originalFilename));
    return baseName || 'Untitled Project';
  }

  private async verifyZipMagicBytes(filePath: string): Promise<void> {
    const handle = await fs.open(filePath, 'r');
    try {
      const header = Buffer.alloc(4);
      const { bytesRead } = await handle.read(header, 0, 4, 0);
      if (bytesRead < 4) {
        throw new BadRequestException('Uploaded file is empty or invalid.');
      }

      // Standard ZIP local file header (PK\x03\x04) or empty archive (PK\x05\x06)
      const isZipHeader =
        header[0] === 0x50 &&
        header[1] === 0x4b &&
        ((header[2] === 0x03 && header[3] === 0x04) ||
          (header[2] === 0x05 && header[3] === 0x06));

      if (!isZipHeader) {
        throw new BadRequestException('Uploaded file is not a valid ZIP archive.');
      }
    } finally {
      await handle.close();
    }
  }

  private async extractSafely(
    zipPath: string,
    targetDir: string,
  ): Promise<number> {
    let zip: AdmZip;
    try {
      zip = new AdmZip(zipPath);
    } catch {
      throw new BadRequestException('Corrupted or unreadable ZIP archive.');
    }

    const entries = zip.getEntries();
    if (entries.length === 0) {
      throw new BadRequestException('ZIP archive is empty.');
    }

    await fs.mkdir(targetDir, { recursive: true });

    let extractedCount = 0;
    let totalUncompressedSize = 0;

    for (const entry of entries) {
      if (entry.isDirectory) {
        continue;
      }

      // Reject Unix symlinks (file type bits 0o120000) to prevent symlink traversal
      const unixMode = (entry.header.attr >>> 16) & 0o170000;
      if (unixMode === 0o120000) {
        throw new BadRequestException(
          'Suspicious archive: symbolic links are not allowed.',
        );
      }

      const rawName = entry.entryName;
      if (this.hasIgnoredDirectory(rawName)) {
        continue;
      }

      const safeTargetPath = this.resolveSafePath(targetDir, rawName);

      extractedCount += 1;
      if (extractedCount > MAX_EXTRACTED_FILES) {
        throw new BadRequestException(
          `Archive exceeds maximum allowed file count (${MAX_EXTRACTED_FILES}).`,
        );
      }

      const declaredSize = entry.header.size;
      if (declaredSize < 0) {
        throw new BadRequestException('Suspicious archive entry size.');
      }

      const data = entry.getData();
      totalUncompressedSize += data.byteLength;
      if (totalUncompressedSize > MAX_UNCOMPRESSED_BYTES) {
        throw new BadRequestException(
          'Archive exceeds maximum allowed uncompressed size.',
        );
      }

      await fs.mkdir(path.dirname(safeTargetPath), { recursive: true });
      await fs.writeFile(safeTargetPath, data);
    }

    if (extractedCount === 0) {
      throw new BadRequestException(
        'ZIP archive contains no extractable project files.',
      );
    }

    return extractedCount;
  }

  private hasIgnoredDirectory(entryName: string): boolean {
    const segments = entryName.split(/[/\\]+/).filter(Boolean);
    return segments.some((segment) => IGNORED_DIRECTORIES.has(segment));
  }

  private resolveSafePath(targetDir: string, entryName: string): string {
    if (
      !entryName ||
      entryName.startsWith('/') ||
      entryName.startsWith('\\') ||
      /^[a-zA-Z]:/.test(entryName)
    ) {
      throw new BadRequestException(
        'Unsafe file path detected in ZIP archive.',
      );
    }

    const resolvedTarget = path.resolve(targetDir, entryName);
    const normalizedRoot = targetDir.endsWith(path.sep)
      ? targetDir
      : `${targetDir}${path.sep}`;

    if (!resolvedTarget.startsWith(normalizedRoot)) {
      throw new BadRequestException(
        'Path traversal (ZIP Slip) detected in archive.',
      );
    }

    return resolvedTarget;
  }

  private async safeRemoveFile(filePath: string): Promise<void> {
    try {
      await fs.rm(filePath, { force: true });
    } catch {
      // Ignore cleanup errors for temporary files
    }
  }

  private async safeRemoveDir(dirPath: string): Promise<void> {
    try {
      await fs.rm(dirPath, { recursive: true, force: true });
    } catch {
      // Ignore cleanup errors for failed extractions
    }
  }
}
