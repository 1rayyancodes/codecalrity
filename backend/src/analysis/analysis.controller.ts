import { Controller, Get, Param, Post } from '@nestjs/common';
import {
  AnalysisService,
  type AnalyzeProjectResult,
  type ChangeImpactResult,
  type CircularDependenciesResult,
  type ProjectArchitectureResult,
  type ProjectGraphResult,
  type ProjectStatisticsResult,
} from './analysis.service.js';

@Controller('api/projects')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Post(':projectId/analyze')
  async analyzeProject(
    @Param('projectId') projectId: string,
  ): Promise<AnalyzeProjectResult> {
    return this.analysisService.analyzeProject(projectId);
  }

  @Get(':projectId/graph')
  async getProjectGraph(
    @Param('projectId') projectId: string,
  ): Promise<ProjectGraphResult> {
    return this.analysisService.getProjectGraph(projectId);
  }

  @Get(':projectId/architecture')
  async getProjectArchitecture(
    @Param('projectId') projectId: string,
  ): Promise<ProjectArchitectureResult> {
    return this.analysisService.getProjectArchitecture(projectId);
  }

  @Get(':projectId/circular-dependencies')
  async getCircularDependencies(
    @Param('projectId') projectId: string,
  ): Promise<CircularDependenciesResult> {
    return this.analysisService.getCircularDependencies(projectId);
  }

  @Get(':projectId/impact/:fileId')
  async getChangeImpact(
    @Param('projectId') projectId: string,
    @Param('fileId') fileId: string,
  ): Promise<ChangeImpactResult> {
    return this.analysisService.getChangeImpact(projectId, fileId);
  }

  @Get(':projectId/statistics')
  async getProjectStatistics(
    @Param('projectId') projectId: string,
  ): Promise<ProjectStatisticsResult> {
    return this.analysisService.getProjectStatistics(projectId);
  }
}
