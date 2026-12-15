import { PrismaService } from '../database/prisma.service.js';
import { CodeIntelligenceService } from '../intelligence/code-intelligence.service.js';
export interface UnresolvedImport {
    sourceFile: string;
    specifier: string;
}
export interface AnalyzeProjectResult {
    projectId: string;
    totalFilesAnalyzed: number;
    totalImports: number;
    totalExports: number;
    resolvedDependencies: number;
    externalImports: string[];
    unresolvedImports: UnresolvedImport[];
    status: 'analyzed';
    codeIntelligenceStatus?: 'completed' | 'failed';
}
export interface GraphNodeData {
    id: string;
    filePath: string;
    extension: string;
}
export interface GraphEdgeData {
    id: string;
    source: string;
    target: string;
}
export interface ProjectGraphResult {
    projectId: string;
    projectName: string;
    nodes: GraphNodeData[];
    edges: GraphEdgeData[];
}
export interface ArchitectureFileItem {
    id: string;
    name: string;
    filePath: string;
    extension: string;
}
export interface ArchitectureFolderNode {
    name: string;
    path: string;
    fileCount: number;
    directFileCount: number;
    files: ArchitectureFileItem[];
    folders: ArchitectureFolderNode[];
}
export interface FolderDependencySummary {
    sourceFolder: string;
    targetFolder: string;
    count: number;
}
export interface ProjectArchitectureResult {
    projectId: string;
    projectName: string;
    totalFiles: number;
    totalFolders: number;
    extensionCounts: Record<string, number>;
    tree: ArchitectureFolderNode;
    folderDependencies: FolderDependencySummary[];
}
export interface CircularDependencyGroup {
    id: string;
    fileIds: string[];
    files: string[];
    cyclePath: string[];
}
export interface CircularDependenciesResult {
    projectId: string;
    totalCycles: number;
    cycles: CircularDependencyGroup[];
}
export interface ImpactedFileItem {
    id: string;
    filePath: string;
    extension: string;
    distance: number;
}
export interface ChangeImpactResult {
    projectId: string;
    selectedFile: {
        id: string;
        filePath: string;
        extension: string;
    };
    directDependents: ImpactedFileItem[];
    indirectDependents: ImpactedFileItem[];
    allImpactedFiles: ImpactedFileItem[];
    totalImpactedFiles: number;
}
export interface FileDependencyRankItem {
    id: string;
    filePath: string;
    extension: string;
    count: number;
}
export interface ProjectStatisticsResult {
    projectId: string;
    projectName: string;
    totalFiles: number;
    totalFolders: number;
    extensionCounts: Record<string, number>;
    totalDependencies: number;
    totalImports: number;
    totalExports: number;
    hasAnalysisResult: boolean;
    topImportedFiles: FileDependencyRankItem[];
    topOutgoingFiles: FileDependencyRankItem[];
}
export declare class AnalysisService {
    private readonly prisma;
    private readonly codeIntelligenceService;
    constructor(prisma: PrismaService, codeIntelligenceService: CodeIntelligenceService);
    analyzeProject(projectId: string): Promise<AnalyzeProjectResult>;
    private parseFileAst;
    private getScriptKind;
    private hasExportModifier;
    private isRelativeImport;
    private resolveRelativeImport;
    private normalizePosixPath;
    getProjectGraph(projectId: string): Promise<ProjectGraphResult>;
    getProjectArchitecture(projectId: string): Promise<ProjectArchitectureResult>;
    private computeRecursiveFileCounts;
    getCircularDependencies(projectId: string): Promise<CircularDependenciesResult>;
    private findStronglyConnectedComponents;
    private findRepresentativeCyclePath;
    getChangeImpact(projectId: string, fileId: string): Promise<ChangeImpactResult>;
    getProjectStatistics(projectId: string): Promise<ProjectStatisticsResult>;
}
