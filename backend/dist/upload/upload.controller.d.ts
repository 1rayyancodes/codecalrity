import { UploadService, type UploadProjectResult } from './upload.service.js';
export declare class UploadController {
    private readonly uploadService;
    constructor(uploadService: UploadService);
    uploadProject(file: Express.Multer.File | undefined, name?: string, description?: string): Promise<UploadProjectResult>;
}
