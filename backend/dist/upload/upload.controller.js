var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Body, Controller, Post, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { UploadService } from './upload.service.js';
const MAX_ZIP_SIZE_BYTES = 50 * 1024 * 1024;
const TMP_UPLOAD_DIR = path.resolve(process.cwd(), 'uploads', 'tmp');
const ALLOWED_ZIP_MIMES = new Set([
    'application/zip',
    'application/x-zip-compressed',
    'multipart/x-zip',
    'application/octet-stream',
]);
let UploadController = class UploadController {
    uploadService;
    constructor(uploadService) {
        this.uploadService = uploadService;
    }
    async uploadProject(file, name, description) {
        if (!file) {
            throw new BadRequestException('A ZIP file must be uploaded in the "file" field.');
        }
        return this.uploadService.handleZipUpload(file, name, description);
    }
};
__decorate([
    Post('upload'),
    UseInterceptors(FileInterceptor('file', {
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
                cb(new BadRequestException('Only .zip archive files are allowed.'), false);
                return;
            }
            cb(null, true);
        },
    })),
    __param(0, UploadedFile()),
    __param(1, Body('name')),
    __param(2, Body('description')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadProject", null);
UploadController = __decorate([
    Controller('api/projects'),
    __metadata("design:paramtypes", [UploadService])
], UploadController);
export { UploadController };
//# sourceMappingURL=upload.controller.js.map