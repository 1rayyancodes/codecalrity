import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Project: 'Project',
    SourceFile: 'SourceFile',
    Dependency: 'Dependency',
    AnalysisResult: 'AnalysisResult',
    CodeIntelligenceReport: 'CodeIntelligenceReport',
    CodeIntelligenceFinding: 'CodeIntelligenceFinding',
    ProjectChatMessage: 'ProjectChatMessage'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const ProjectScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    hiddenFromRecent: 'hiddenFromRecent',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SourceFileScalarFieldEnum = {
    id: 'id',
    filePath: 'filePath',
    extension: 'extension',
    content: 'content',
    projectId: 'projectId'
};
export const DependencyScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    sourceFileId: 'sourceFileId',
    targetFileId: 'targetFileId'
};
export const AnalysisResultScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    totalFiles: 'totalFiles',
    totalImports: 'totalImports',
    totalExports: 'totalExports',
    createdAt: 'createdAt'
};
export const CodeIntelligenceReportScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    healthScore: 'healthScore',
    totalIssues: 'totalIssues',
    highCount: 'highCount',
    mediumCount: 'mediumCount',
    lowCount: 'lowCount',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const CodeIntelligenceFindingScalarFieldEnum = {
    id: 'id',
    reportId: 'reportId',
    projectId: 'projectId',
    title: 'title',
    category: 'category',
    severity: 'severity',
    filePath: 'filePath',
    lineNumber: 'lineNumber',
    explanation: 'explanation',
    impact: 'impact',
    suggestion: 'suggestion',
    createdAt: 'createdAt'
};
export const ProjectChatMessageScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    role: 'role',
    text: 'text',
    referencedFiles: 'referencedFiles',
    model: 'model',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map