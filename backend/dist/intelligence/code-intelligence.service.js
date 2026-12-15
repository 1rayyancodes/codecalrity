var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import ts from 'typescript';
import { PrismaService } from '../database/prisma.service.js';
export const CODE_INTELLIGENCE_THRESHOLDS = {
    maxNestingDepth: 3,
    maxLoopsPerFunction: 2,
    maxFunctionLines: 40,
    highSeverityFunctionLines: 80,
    maxBranchesPerFunction: 6,
    maxLogicalOperators: 3,
    maxFileLines: 300,
    highSeverityFileLines: 600,
    maxFunctionsPerFile: 10,
    maxDependenciesPerFile: 10,
    minDuplicateLines: 4,
};
export const SCORING_FORMULA_DESCRIPTION = 'Starts at 100. Deductions are grouped by rule so repeated occurrences have diminishing impact: High (-10 first, -4 extra, max -22), Medium (-5 first, -2 extra, max -13), Low (-2 first, -1 extra, max -6). Clamped to 0–100.';
let CodeIntelligenceService = class CodeIntelligenceService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getProjectIntelligence(projectId) {
        this.assertValidProjectId(projectId);
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true, name: true },
        });
        if (!project) {
            throw new NotFoundException(`Project "${projectId}" not found.`);
        }
        const report = await this.prisma.codeIntelligenceReport.findUnique({
            where: { projectId },
            include: {
                findings: {
                    orderBy: [{ filePath: 'asc' }, { lineNumber: 'asc' }],
                },
            },
        });
        if (!report) {
            return {
                projectId: project.id,
                projectName: project.name,
                hasReport: false,
                healthScore: 100,
                totalIssues: 0,
                severityCounts: { High: 0, Medium: 0, Low: 0 },
                categoryCounts: { complexity: 0, quality: 0, structure: 0 },
                scoringFormula: SCORING_FORMULA_DESCRIPTION,
                updatedAt: null,
                findings: [],
            };
        }
        const severityOrder = {
            High: 0,
            Medium: 1,
            Low: 2,
        };
        const sortedFindings = [...report.findings].sort((a, b) => (severityOrder[a.severity] ?? 3) - (severityOrder[b.severity] ?? 3) ||
            a.filePath.localeCompare(b.filePath) ||
            (a.lineNumber ?? 0) - (b.lineNumber ?? 0));
        const categoryCounts = { complexity: 0, quality: 0, structure: 0 };
        for (const f of sortedFindings) {
            if (f.category === 'complexity')
                categoryCounts.complexity += 1;
            else if (f.category === 'quality')
                categoryCounts.quality += 1;
            else if (f.category === 'structure')
                categoryCounts.structure += 1;
        }
        return {
            projectId: project.id,
            projectName: project.name,
            hasReport: true,
            healthScore: report.healthScore,
            totalIssues: report.totalIssues,
            severityCounts: {
                High: report.highCount,
                Medium: report.mediumCount,
                Low: report.lowCount,
            },
            categoryCounts,
            scoringFormula: SCORING_FORMULA_DESCRIPTION,
            updatedAt: report.updatedAt.toISOString(),
            findings: sortedFindings.map((f) => ({
                id: f.id,
                title: f.title,
                category: f.category,
                severity: f.severity,
                filePath: f.filePath,
                lineNumber: f.lineNumber,
                explanation: f.explanation,
                impact: f.impact,
                suggestion: f.suggestion,
            })),
        };
    }
    async analyzeProject(projectId, options) {
        this.assertValidProjectId(projectId);
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true, name: true },
        });
        if (!project) {
            throw new NotFoundException(`Project "${projectId}" not found.`);
        }
        const [sourceFiles, dependencies] = await Promise.all([
            this.prisma.sourceFile.findMany({
                where: { projectId },
                select: {
                    id: true,
                    filePath: true,
                    extension: true,
                    content: true,
                },
                orderBy: { filePath: 'asc' },
            }),
            this.prisma.dependency.findMany({
                where: { projectId, targetFileId: { not: null } },
                select: { sourceFileId: true, targetFileId: true },
            }),
        ]);
        if (sourceFiles.length === 0) {
            throw new BadRequestException('Project has not been scanned yet or contains no source files.');
        }
        const findings = [];
        const parsedSources = new Map();
        const duplicateBuckets = new Map();
        for (const file of sourceFiles) {
            const content = file.content ?? '';
            const scriptKind = this.getScriptKind(file.extension);
            const sf = ts.createSourceFile(file.filePath, content, ts.ScriptTarget.Latest, true, scriptKind);
            parsedSources.set(file.filePath, sf);
            this.analyzeFileComplexity(sf, file.filePath, findings);
            this.analyzeFileQuality(sf, file.filePath, content, findings, duplicateBuckets);
            this.analyzeFileStructure(sf, file.filePath, content, findings);
        }
        this.collectUnusedDiagnostics(parsedSources, findings);
        this.collectDuplicateFindings(duplicateBuckets, findings);
        this.collectDependencyStructureFindings(sourceFiles, dependencies, options?.unresolvedImports ?? [], findings);
        const highCount = findings.filter((f) => f.severity === 'High').length;
        const mediumCount = findings.filter((f) => f.severity === 'Medium').length;
        const lowCount = findings.filter((f) => f.severity === 'Low').length;
        const healthScore = this.computeHealthScore(findings);
        await this.prisma.$transaction(async (tx) => {
            const existing = await tx.codeIntelligenceReport.findUnique({
                where: { projectId },
                select: { id: true },
            });
            if (existing) {
                await tx.codeIntelligenceFinding.deleteMany({
                    where: { reportId: existing.id },
                });
            }
            const report = await tx.codeIntelligenceReport.upsert({
                where: { projectId },
                update: {
                    healthScore,
                    totalIssues: findings.length,
                    highCount,
                    mediumCount,
                    lowCount,
                },
                create: {
                    projectId,
                    healthScore,
                    totalIssues: findings.length,
                    highCount,
                    mediumCount,
                    lowCount,
                },
            });
            if (findings.length > 0) {
                await tx.codeIntelligenceFinding.createMany({
                    data: findings.map((f) => ({
                        reportId: report.id,
                        projectId,
                        title: f.title,
                        category: f.category,
                        severity: f.severity,
                        filePath: f.filePath,
                        lineNumber: f.lineNumber,
                        explanation: f.explanation,
                        impact: f.impact,
                        suggestion: f.suggestion,
                    })),
                });
            }
        });
        return this.getProjectIntelligence(projectId);
    }
    analyzeFileComplexity(sf, filePath, findings) {
        const visitNode = (node, depth) => {
            if (this.isNestingNode(node)) {
                const nextDepth = depth + 1;
                if (nextDepth === CODE_INTELLIGENCE_THRESHOLDS.maxNestingDepth + 1) {
                    const line = this.getLineNumber(sf, node.getStart(sf));
                    findings.push({
                        title: 'Deeply nested conditional logic',
                        category: 'complexity',
                        severity: 'Medium',
                        filePath,
                        lineNumber: line,
                        explanation: `Control-flow nesting reaches depth ${nextDepth} (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxNestingDepth}).`,
                        impact: 'Deeply nested blocks make execution paths harder to trace and increase the chance of logic mistakes when editing.',
                        suggestion: 'Use early returns (guard clauses) or extract inner blocks into small, named helper functions.',
                    });
                }
                ts.forEachChild(node, (child) => visitNode(child, nextDepth));
                return;
            }
            if (this.isFunctionWithBody(node)) {
                this.inspectFunctionComplexity(sf, filePath, node, findings);
            }
            if (ts.isBinaryExpression(node) && this.isLogicalOperator(node.operatorToken.kind)) {
                const isRootLogical = !node.parent ||
                    !ts.isBinaryExpression(node.parent) ||
                    !this.isLogicalOperator(node.parent.operatorToken.kind);
                if (isRootLogical) {
                    const opCount = this.countLogicalOperators(node);
                    if (opCount > CODE_INTELLIGENCE_THRESHOLDS.maxLogicalOperators) {
                        findings.push({
                            title: 'Complex logical expression',
                            category: 'complexity',
                            severity: 'Low',
                            filePath,
                            lineNumber: this.getLineNumber(sf, node.getStart(sf)),
                            explanation: `This expression combines ${opCount} logical operators (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxLogicalOperators}).`,
                            impact: 'Long chains of &&, ||, or ?? are difficult to read and verify at a glance.',
                            suggestion: 'Assign sub-conditions to descriptive boolean variables or extract a helper predicate function.',
                        });
                    }
                }
            }
            ts.forEachChild(node, (child) => visitNode(child, depth));
        };
        visitNode(sf, 0);
    }
    inspectFunctionComplexity(sf, filePath, fn, findings) {
        const startLine = this.getLineNumber(sf, fn.getStart(sf));
        const endLine = this.getLineNumber(sf, fn.getEnd());
        const lineCount = endLine - startLine + 1;
        const fnName = this.getFunctionLabel(fn);
        if (lineCount > CODE_INTELLIGENCE_THRESHOLDS.maxFunctionLines) {
            const isHigh = lineCount > CODE_INTELLIGENCE_THRESHOLDS.highSeverityFunctionLines;
            findings.push({
                title: 'Long function',
                category: 'complexity',
                severity: isHigh ? 'High' : 'Medium',
                filePath,
                lineNumber: startLine,
                explanation: `${fnName} spans ${lineCount} lines (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxFunctionLines} lines).`,
                impact: 'Long functions often mix multiple responsibilities, making them harder to test and modify safely.',
                suggestion: 'Split distinct steps into smaller, single-purpose helper functions with clear names.',
            });
        }
        let loopCount = 0;
        let branchCount = 0;
        const walkBody = (node) => {
            if (node !== fn && ts.isFunctionLike(node)) {
                return;
            }
            if (this.isLoopNode(node)) {
                loopCount += 1;
            }
            if (this.isBranchNode(node)) {
                branchCount += 1;
            }
            ts.forEachChild(node, walkBody);
        };
        if (fn.body) {
            walkBody(fn.body);
        }
        if (loopCount > CODE_INTELLIGENCE_THRESHOLDS.maxLoopsPerFunction) {
            findings.push({
                title: 'Excessive loops inside function',
                category: 'complexity',
                severity: 'Medium',
                filePath,
                lineNumber: startLine,
                explanation: `${fnName} contains ${loopCount} loop statements (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxLoopsPerFunction}).`,
                impact: 'Multiple loops in one function increase cognitive load and can hide performance bottlenecks.',
                suggestion: 'Extract loop-based transformations into dedicated helper functions or array methods.',
            });
        }
        if (branchCount > CODE_INTELLIGENCE_THRESHOLDS.maxBranchesPerFunction) {
            findings.push({
                title: 'Too many conditional branches',
                category: 'complexity',
                severity: 'Medium',
                filePath,
                lineNumber: startLine,
                explanation: `${fnName} has ${branchCount} conditional branches (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxBranchesPerFunction}).`,
                impact: 'High branching increases the number of test cases needed and makes edge-case bugs more likely.',
                suggestion: 'Consider lookup maps, polymorphism, or splitting conditional handlers into separate functions.',
            });
        }
    }
    analyzeFileQuality(sf, filePath, content, findings, duplicateBuckets) {
        const walk = (node) => {
            if (this.isFunctionWithBody(node) && ts.isBlock(node.body)) {
                const line = this.getLineNumber(sf, node.getStart(sf));
                const label = this.getFunctionLabel(node);
                if (node.body.statements.length === 0) {
                    findings.push({
                        title: 'Empty function body',
                        category: 'quality',
                        severity: 'Low',
                        filePath,
                        lineNumber: line,
                        explanation: `${label} has an empty body with no statements.`,
                        impact: 'Empty functions can indicate unfinished work or dead code that confuses readers.',
                        suggestion: 'Implement the intended behavior, remove the function if unused, or add a clear comment if it is an intentional no-op.',
                    });
                }
                else {
                    const bodyText = node.body.getText(sf);
                    const bodyLines = bodyText.split(/\r?\n/).length;
                    if (bodyLines >= CODE_INTELLIGENCE_THRESHOLDS.minDuplicateLines) {
                        const normalized = bodyText.replace(/\s+/g, ' ').trim();
                        if (normalized.length > 40) {
                            const bucket = duplicateBuckets.get(normalized) ?? [];
                            bucket.push({ filePath, lineNumber: line, label });
                            duplicateBuckets.set(normalized, bucket);
                        }
                    }
                }
            }
            ts.forEachChild(node, walk);
        };
        walk(sf);
        const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard, content);
        let token = scanner.scan();
        while (token !== ts.SyntaxKind.EndOfFileToken) {
            if (token === ts.SyntaxKind.SingleLineCommentTrivia ||
                token === ts.SyntaxKind.MultiLineCommentTrivia) {
                const text = scanner.getTokenText();
                if (/\b(TODO|FIXME)\b/i.test(text)) {
                    const line = this.getLineNumber(sf, scanner.getTokenStart());
                    findings.push({
                        title: 'TODO/FIXME comment present',
                        category: 'quality',
                        severity: 'Low',
                        filePath,
                        lineNumber: line,
                        explanation: `Found a ${/FIXME/i.test(text) ? 'FIXME' : 'TODO'} comment indicating pending or incomplete work.`,
                        impact: 'Unresolved TODO/FIXME notes can accumulate technical debt if left untracked.',
                        suggestion: 'Resolve the note, or track it in an issue tracker if it is planned for later.',
                    });
                }
            }
            token = scanner.scan();
        }
    }
    analyzeFileStructure(sf, filePath, content, findings) {
        const lineCount = content.split(/\r?\n/).length;
        if (lineCount > CODE_INTELLIGENCE_THRESHOLDS.maxFileLines) {
            const isHigh = lineCount > CODE_INTELLIGENCE_THRESHOLDS.highSeverityFileLines;
            findings.push({
                title: 'Very large source file',
                category: 'structure',
                severity: isHigh ? 'High' : 'Medium',
                filePath,
                lineNumber: 1,
                explanation: `This file has ${lineCount} lines (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxFileLines} lines).`,
                impact: 'Large files are harder to navigate, review, and maintain without unintended side effects.',
                suggestion: 'Split cohesive groups of functions, types, or components into smaller modules.',
            });
        }
        let functionCount = 0;
        const countFunctions = (node) => {
            if (ts.isFunctionDeclaration(node) ||
                ts.isClassDeclaration(node) ||
                ts.isMethodDeclaration(node)) {
                functionCount += 1;
            }
            ts.forEachChild(node, countFunctions);
        };
        countFunctions(sf);
        if (functionCount > CODE_INTELLIGENCE_THRESHOLDS.maxFunctionsPerFile) {
            findings.push({
                title: 'High responsibility density in file',
                category: 'structure',
                severity: 'Low',
                filePath,
                lineNumber: 1,
                explanation: `This file defines ${functionCount} functions/classes (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxFunctionsPerFile}).`,
                impact: 'Packing many unrelated functions or classes into one file reduces modularity and reusability.',
                suggestion: 'Group related functions into focused submodules by feature or responsibility.',
            });
        }
    }
    collectUnusedDiagnostics(parsedSources, findings) {
        if (parsedSources.size === 0)
            return;
        const options = {
            target: ts.ScriptTarget.Latest,
            module: ts.ModuleKind.ESNext,
            allowJs: true,
            checkJs: false,
            jsx: ts.JsxEmit.Preserve,
            noEmit: true,
            noUnusedLocals: true,
            noLib: true,
            skipLibCheck: true,
        };
        const host = {
            getSourceFile: (fileName) => parsedSources.get(fileName),
            getDefaultLibFileName: () => 'lib.d.ts',
            writeFile: () => undefined,
            getCurrentDirectory: () => '',
            getCanonicalFileName: (f) => f,
            useCaseSensitiveFileNames: () => true,
            getNewLine: () => '\n',
            fileExists: (fileName) => parsedSources.has(fileName),
            readFile: (fileName) => parsedSources.get(fileName)?.text,
        };
        const program = ts.createProgram(Array.from(parsedSources.keys()), options, host);
        for (const [filePath, sf] of parsedSources.entries()) {
            const diagnostics = program.getSemanticDiagnostics(sf);
            for (const diag of diagnostics) {
                if (diag.code !== 6133 && diag.code !== 6192 && diag.code !== 6196) {
                    continue;
                }
                const pos = diag.start ?? 0;
                const lineNumber = this.getLineNumber(sf, pos);
                const isImport = diag.code === 6192 || this.isInsideImport(sf, pos);
                const message = ts.flattenDiagnosticMessageText(diag.messageText, ' ');
                findings.push({
                    title: isImport ? 'Unused import' : 'Unused variable or declaration',
                    category: 'quality',
                    severity: 'Low',
                    filePath,
                    lineNumber,
                    explanation: message,
                    impact: 'Unused imports and variables add visual clutter and can mislead developers about what a module actually uses.',
                    suggestion: isImport
                        ? 'Remove the unused import to keep module dependencies clean.'
                        : 'Remove the unused declaration or use it where intended.',
                });
            }
        }
    }
    collectDuplicateFindings(duplicateBuckets, findings) {
        for (const occurrences of duplicateBuckets.values()) {
            if (occurrences.length < 2)
                continue;
            const locations = occurrences
                .slice(0, 3)
                .map((o) => `${o.filePath}:${o.lineNumber}`)
                .join(', ');
            const first = occurrences[0];
            findings.push({
                title: 'Duplicate code pattern detected',
                category: 'quality',
                severity: 'Low',
                filePath: first.filePath,
                lineNumber: first.lineNumber,
                explanation: `${occurrences.length} functions share an identical normalized implementation (${locations}).`,
                impact: 'Duplicated logic means future bug fixes or behavior updates must be applied in multiple places.',
                suggestion: 'Extract the shared logic into a single reusable helper function and call it from each location.',
            });
        }
    }
    collectDependencyStructureFindings(sourceFiles, dependencies, unresolvedImports, findings) {
        const filePathById = new Map(sourceFiles.map((f) => [f.id, f.filePath]));
        const outgoingCount = new Map();
        const adj = new Map();
        for (const file of sourceFiles) {
            adj.set(file.id, []);
        }
        for (const dep of dependencies) {
            if (!dep.targetFileId)
                continue;
            outgoingCount.set(dep.sourceFileId, (outgoingCount.get(dep.sourceFileId) ?? 0) + 1);
            const list = adj.get(dep.sourceFileId);
            if (list && !list.includes(dep.targetFileId)) {
                list.push(dep.targetFileId);
            }
        }
        for (const [fileId, count] of outgoingCount.entries()) {
            if (count > CODE_INTELLIGENCE_THRESHOLDS.maxDependenciesPerFile) {
                const filePath = filePathById.get(fileId);
                if (!filePath)
                    continue;
                findings.push({
                    title: 'Excessive outgoing dependencies',
                    category: 'structure',
                    severity: 'Medium',
                    filePath,
                    lineNumber: 1,
                    explanation: `This file imports ${count} internal modules (threshold: ${CODE_INTELLIGENCE_THRESHOLDS.maxDependenciesPerFile}).`,
                    impact: 'Files with many dependencies are tightly coupled and break more easily when other modules change.',
                    suggestion: 'Break this file into smaller modules or introduce a facade/service boundary.',
                });
            }
        }
        const sccs = this.findCircularSccs(sourceFiles.map((f) => f.id), adj);
        for (const scc of sccs) {
            const fileNames = scc
                .map((id) => filePathById.get(id) ?? id)
                .sort();
            findings.push({
                title: 'Circular dependency detected',
                category: 'structure',
                severity: 'High',
                filePath: fileNames[0] ?? 'unknown',
                lineNumber: 1,
                explanation: `Files form a circular import loop: ${fileNames.join(' ↔ ')}.`,
                impact: 'Circular dependencies can cause undefined imports at runtime, complicate bundling, and tightly couple modules.',
                suggestion: 'Extract shared types or helpers into a separate module that both files can import one-way.',
            });
        }
        for (const unresolved of unresolvedImports) {
            findings.push({
                title: 'Unresolved relative import',
                category: 'structure',
                severity: 'Medium',
                filePath: unresolved.sourceFile,
                lineNumber: 1,
                explanation: `Relative import "${unresolved.specifier}" could not be matched to any scanned source file.`,
                impact: 'Missing or misnamed relative imports may cause build or runtime failures.',
                suggestion: 'Verify the target file path and extension, or confirm the file is included in the uploaded archive.',
            });
        }
    }
    findCircularSccs(nodeIds, adj) {
        let index = 0;
        const indices = new Map();
        const lowlink = new Map();
        const onStack = new Set();
        const stack = [];
        const cyclic = [];
        const strongConnect = (v) => {
            indices.set(v, index);
            lowlink.set(v, index);
            index += 1;
            stack.push(v);
            onStack.add(v);
            for (const w of adj.get(v) ?? []) {
                if (!indices.has(w)) {
                    strongConnect(w);
                    lowlink.set(v, Math.min(lowlink.get(v), lowlink.get(w)));
                }
                else if (onStack.has(w)) {
                    lowlink.set(v, Math.min(lowlink.get(v), indices.get(w)));
                }
            }
            if (lowlink.get(v) === indices.get(v)) {
                const component = [];
                while (stack.length > 0) {
                    const w = stack.pop();
                    onStack.delete(w);
                    component.push(w);
                    if (w === v)
                        break;
                }
                if (component.length > 1 ||
                    (component.length === 1 && adj.get(v)?.includes(v))) {
                    cyclic.push(component);
                }
            }
        };
        for (const id of nodeIds) {
            if (!indices.has(id)) {
                strongConnect(id);
            }
        }
        return cyclic;
    }
    computeHealthScore(findings) {
        const countsByRule = new Map();
        for (const f of findings) {
            const key = `${f.category}::${f.title}`;
            const existing = countsByRule.get(key);
            if (existing) {
                existing.count += 1;
            }
            else {
                countsByRule.set(key, { severity: f.severity, count: 1 });
            }
        }
        let deduction = 0;
        for (const { severity, count } of countsByRule.values()) {
            if (severity === 'High') {
                deduction += Math.min(22, 10 + (count - 1) * 4);
            }
            else if (severity === 'Medium') {
                deduction += Math.min(13, 5 + (count - 1) * 2);
            }
            else {
                deduction += Math.min(6, 2 + (count - 1) * 1);
            }
        }
        return Math.max(0, Math.min(100, 100 - deduction));
    }
    isFunctionWithBody(node) {
        return ((ts.isFunctionDeclaration(node) ||
            ts.isFunctionExpression(node) ||
            ts.isArrowFunction(node) ||
            ts.isMethodDeclaration(node) ||
            ts.isConstructorDeclaration(node) ||
            ts.isGetAccessorDeclaration(node) ||
            ts.isSetAccessorDeclaration(node)) &&
            node.body !== undefined);
    }
    isNestingNode(node) {
        return (ts.isIfStatement(node) ||
            ts.isForStatement(node) ||
            ts.isForOfStatement(node) ||
            ts.isForInStatement(node) ||
            ts.isWhileStatement(node) ||
            ts.isDoStatement(node) ||
            ts.isSwitchStatement(node));
    }
    isLoopNode(node) {
        return (ts.isForStatement(node) ||
            ts.isForOfStatement(node) ||
            ts.isForInStatement(node) ||
            ts.isWhileStatement(node) ||
            ts.isDoStatement(node));
    }
    isBranchNode(node) {
        return (ts.isIfStatement(node) ||
            ts.isCaseClause(node) ||
            ts.isConditionalExpression(node) ||
            ts.isCatchClause(node));
    }
    isLogicalOperator(kind) {
        return (kind === ts.SyntaxKind.AmpersandAmpersandToken ||
            kind === ts.SyntaxKind.BarBarToken ||
            kind === ts.SyntaxKind.QuestionQuestionToken);
    }
    countLogicalOperators(node) {
        if (ts.isBinaryExpression(node) &&
            this.isLogicalOperator(node.operatorToken.kind)) {
            return (1 +
                this.countLogicalOperators(node.left) +
                this.countLogicalOperators(node.right));
        }
        return 0;
    }
    isInsideImport(sf, pos) {
        let found = false;
        const visit = (node) => {
            if (found)
                return;
            if (pos >= node.getStart(sf) && pos <= node.getEnd()) {
                if (ts.isImportDeclaration(node)) {
                    found = true;
                    return;
                }
                ts.forEachChild(node, visit);
            }
        };
        visit(sf);
        return found;
    }
    getFunctionLabel(fn) {
        if ('name' in fn && fn.name && ts.isIdentifier(fn.name)) {
            return `Function "${fn.name.text}"`;
        }
        if (fn.parent &&
            ts.isVariableDeclaration(fn.parent) &&
            ts.isIdentifier(fn.parent.name)) {
            return `Function "${fn.parent.name.text}"`;
        }
        return 'Anonymous function';
    }
    getLineNumber(sf, pos) {
        return sf.getLineAndCharacterOfPosition(pos).line + 1;
    }
    getScriptKind(extension) {
        switch (extension.toLowerCase()) {
            case '.jsx':
                return ts.ScriptKind.JSX;
            case '.ts':
                return ts.ScriptKind.TS;
            case '.tsx':
                return ts.ScriptKind.TSX;
            default:
                return ts.ScriptKind.JS;
        }
    }
    assertValidProjectId(projectId) {
        if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
            throw new BadRequestException('Invalid projectId format.');
        }
    }
};
CodeIntelligenceService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CodeIntelligenceService);
export { CodeIntelligenceService };
//# sourceMappingURL=code-intelligence.service.js.map