import { Controller, Param, Post } from '@nestjs/common';
import { ScannerService, type ScanProjectResult } from './scanner.service.js';

@Controller('api/projects')
export class ScannerController {
  constructor(private readonly scannerService: ScannerService) {}

  @Post(':projectId/scan')
  async scanProject(
    @Param('projectId') projectId: string,
  ): Promise<ScanProjectResult> {
    return this.scannerService.scanProject(projectId);
  }
}
