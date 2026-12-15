import { ScannerService, type ScanProjectResult } from './scanner.service.js';
export declare class ScannerController {
    private readonly scannerService;
    constructor(scannerService: ScannerService);
    scanProject(projectId: string): Promise<ScanProjectResult>;
}
