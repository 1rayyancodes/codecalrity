import {
  BadRequestException,
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { UploadService, type UploadProjectResult } from './upload.service.js';

const MAX_ZIP_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB
const TMP_UPLOAD_DIR = path.resolve(process.cwd(), 'uploads', 'tmp');
const ALLOWED_ZIP_MIMES = new Set([
  'application/zip',
  'application/x-zip-compressed',
  'multipart/x-zip',
  'application/octet-stream',
]);

@Controller('api/projects')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          fs.mkdirSync(TMP_UPLOAD_DIR, { recursive: true });
          cb(null, TMP_UPLOAD_DIR);
        },
        filename: (_req, _file, cb) => {
          cb(null, `${randomUUID()}.zip`);
        },
      }),
      limits: {
        fileSize: MAX_ZIP_SIZE_BYTES,
        files: 1,
      },
      fileFilter: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const isZipExt = ext === '.zip';
        const isAllowedMime = ALLOWED_ZIP_MIMES.has(file.mimetype);

        if (!isZipExt || !isAllowedMime) {
          cb(
            new BadRequestException('Only .zip archive files are allowed.'),
            false,
          );
          return;
        }
        cb(null, true);
      },
    }),
  )
  async uploadProject(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body('name') name?: string,
    @Body('description') description?: string,
  ): Promise<UploadProjectResult> {
    if (!file) {
      throw new BadRequestException('A ZIP file must be uploaded in the "file" field.');
    }

    return this.uploadService.handleZipUpload(file, name, description);
  }
}
