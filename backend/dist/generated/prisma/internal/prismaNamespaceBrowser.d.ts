import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly Project: "Project";
    readonly SourceFile: "SourceFile";
    readonly Dependency: "Dependency";
    readonly AnalysisResult: "AnalysisResult";
    readonly CodeIntelligenceReport: "CodeIntelligenceReport";
    readonly CodeIntelligenceFinding: "CodeIntelligenceFinding";
    readonly ProjectChatMessage: "ProjectChatMessage";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const ProjectScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly hiddenFromRecent: "hiddenFromRecent";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum];
export declare const SourceFileScalarFieldEnum: {
    readonly id: "id";
    readonly filePath: "filePath";
    readonly extension: "extension";
    readonly content: "content";
    readonly projectId: "projectId";
};
export type SourceFileScalarFieldEnum = (typeof SourceFileScalarFieldEnum)[keyof typeof SourceFileScalarFieldEnum];
export declare const DependencyScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly sourceFileId: "sourceFileId";
    readonly targetFileId: "targetFileId";
};
export type DependencyScalarFieldEnum = (typeof DependencyScalarFieldEnum)[keyof typeof DependencyScalarFieldEnum];
export declare const AnalysisResultScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly totalFiles: "totalFiles";
    readonly totalImports: "totalImports";
    readonly totalExports: "totalExports";
    readonly createdAt: "createdAt";
};
export type AnalysisResultScalarFieldEnum = (typeof AnalysisResultScalarFieldEnum)[keyof typeof AnalysisResultScalarFieldEnum];
export declare const CodeIntelligenceReportScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly healthScore: "healthScore";
    readonly totalIssues: "totalIssues";
    readonly highCount: "highCount";
    readonly mediumCount: "mediumCount";
    readonly lowCount: "lowCount";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type CodeIntelligenceReportScalarFieldEnum = (typeof CodeIntelligenceReportScalarFieldEnum)[keyof typeof CodeIntelligenceReportScalarFieldEnum];
export declare const CodeIntelligenceFindingScalarFieldEnum: {
    readonly id: "id";
    readonly reportId: "reportId";
    readonly projectId: "projectId";
    readonly title: "title";
    readonly category: "category";
    readonly severity: "severity";
    readonly filePath: "filePath";
    readonly lineNumber: "lineNumber";
    readonly explanation: "explanation";
    readonly impact: "impact";
    readonly suggestion: "suggestion";
    readonly createdAt: "createdAt";
};
export type CodeIntelligenceFindingScalarFieldEnum = (typeof CodeIntelligenceFindingScalarFieldEnum)[keyof typeof CodeIntelligenceFindingScalarFieldEnum];
export declare const ProjectChatMessageScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly role: "role";
    readonly text: "text";
    readonly referencedFiles: "referencedFiles";
    readonly model: "model";
    readonly createdAt: "createdAt";
};
export type ProjectChatMessageScalarFieldEnum = (typeof ProjectChatMessageScalarFieldEnum)[keyof typeof ProjectChatMessageScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
