import { PrismaService } from '../database/prisma.service.js';
export type IntelligenceCategory = 'complexity' | 'quality' | 'structure';
export type IntelligenceSeverity = 'High' | 'Medium' | 'Low';
export declare const CODE_INTELLIGENCE_THRESHOLDS: {
    readonly maxNestingDepth: 3;
    readonly maxLoopsPerFunction: 2;
    readonly maxFunctionLines: 40;
    readonly highSeverityFunctionLines: 80;
    readonly maxBranchesPerFunction: 6;
    readonly maxLogicalOperators: 3;
    readonly maxFileLines: 300;
    readonly highSeverityFileLines: 600;
    readonly maxFunctionsPerFile: 10;
    readonly maxDependenciesPerFile: 10;
    readonly minDuplicateLines: 4;
};
export declare const SCORING_FORMULA_DESCRIPTION = "Starts at 100. Deductions are grouped by rule so repeated occurrences have diminishing impact: High (-10 first, -4 extra, max -22), Medium (-5 first, -2 extra, max -13), Low (-2 first, -1 extra, max -6). Clamped to 0\u2013100.";
export interface FindingDraft {
    title: string;
    category: IntelligenceCategory;
    severity: IntelligenceSeverity;
    filePath: string;
    lineNumber: number | null;
    explanation: string;
    impact: string;
    suggestion: string;
}
export interface CodeIntelligenceReportResponse {
    projectId: string;
    projectName: string;
    hasReport: boolean;
    healthScore: number;
    totalIssues: number;
    severityCounts: {
        High: number;
        Medium: number;
        Low: number;
    };
    categoryCounts: {
        complexity: number;
        quality: number;
        structure: number;
    };
    scoringFormula: string;
    updatedAt: string | null;
    findings: Array<FindingDraft & {
        id: string;
    }>;
}
interface UnresolvedImportInput {
    sourceFile: string;
    specifier: string;
}
export declare class CodeIntelligenceService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getProjectIntelligence(projectId: string): Promise<CodeIntelligenceReportResponse>;
    analyzeProject(projectId: string, options?: {
        unresolvedImports?: UnresolvedImportInput[];
    }): Promise<CodeIntelligenceReportResponse>;
    private analyzeFileComplexity;
    private inspectFunctionComplexity;
    private analyzeFileQuality;
    private analyzeFileStructure;
    private collectUnusedDiagnostics;
    private collectDuplicateFindings;
    private collectDependencyStructureFindings;
    private findCircularSccs;
    private computeHealthScore;
    private isFunctionWithBody;
    private isNestingNode;
    private isLoopNode;
    private isBranchNode;
    private isLogicalOperator;
    private countLogicalOperators;
    private isInsideImport;
    private getFunctionLabel;
    private getLineNumber;
    private getScriptKind;
    private assertValidProjectId;
}
export {};
