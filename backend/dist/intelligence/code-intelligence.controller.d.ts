import { CodeIntelligenceService, type CodeIntelligenceReportResponse } from './code-intelligence.service.js';
export declare class CodeIntelligenceController {
    private readonly codeIntelligenceService;
    constructor(codeIntelligenceService: CodeIntelligenceService);
    getProjectIntelligence(projectId: string): Promise<CodeIntelligenceReportResponse>;
    runProjectIntelligence(projectId: string): Promise<CodeIntelligenceReportResponse>;
}
