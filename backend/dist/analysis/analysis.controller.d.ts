import { AnalysisService, type AnalyzeProjectResult, type ChangeImpactResult, type CircularDependenciesResult, type ProjectArchitectureResult, type ProjectGraphResult, type ProjectStatisticsResult } from './analysis.service.js';
export declare class AnalysisController {
    private readonly analysisService;
    constructor(analysisService: AnalysisService);
    analyzeProject(projectId: string): Promise<AnalyzeProjectResult>;
    getProjectGraph(projectId: string): Promise<ProjectGraphResult>;
    getProjectArchitecture(projectId: string): Promise<ProjectArchitectureResult>;
    getCircularDependencies(projectId: string): Promise<CircularDependenciesResult>;
    getChangeImpact(projectId: string, fileId: string): Promise<ChangeImpactResult>;
    getProjectStatistics(projectId: string): Promise<ProjectStatisticsResult>;
}
