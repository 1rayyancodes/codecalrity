import { Controller, Get, Param, Post } from '@nestjs/common';
import {
  CodeIntelligenceService,
  type CodeIntelligenceReportResponse,
} from './code-intelligence.service.js';

@Controller('api/projects')
export class CodeIntelligenceController {
  constructor(
    private readonly codeIntelligenceService: CodeIntelligenceService,
  ) {}

  @Get(':projectId/intelligence')
  async getProjectIntelligence(
    @Param('projectId') projectId: string,
  ): Promise<CodeIntelligenceReportResponse> {
    return this.codeIntelligenceService.getProjectIntelligence(projectId);
  }

  @Post(':projectId/intelligence')
  async runProjectIntelligence(
    @Param('projectId') projectId: string,
  ): Promise<CodeIntelligenceReportResponse> {
    return this.codeIntelligenceService.analyzeProject(projectId);
  }
}
