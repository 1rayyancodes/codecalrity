import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as path from 'node:path';
import ts from 'typescript';
import { PrismaService } from '../database/prisma.service.js';
import { CodeIntelligenceService } from '../intelligence/code-intelligence.service.js';

const SUPPORTED_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx'] as const;

interface DependencyEdge {
  sourceFileId: string;
  targetFileId: string;
}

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

@Injectable()
export class AnalysisService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly codeIntelligenceService: CodeIntelligenceService,
  ) {}

  async analyzeProject(projectId: string): Promise<AnalyzeProjectResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    const sourceFiles = await this.prisma.sourceFile.findMany({
      where: { projectId },
      select: {
        id: true,
        filePath: true,
        extension: true,
        content: true,
      },
    });

    if (sourceFiles.length === 0) {
      throw new BadRequestException(
        'Project has not been scanned yet or contains no source files.',
      );
    }

    const filePathToId = new Map<string, string>();
    for (const file of sourceFiles) {
      filePathToId.set(this.normalizePosixPath(file.filePath), file.id);
    }

    let totalImports = 0;
    let totalExports = 0;
    const edgeSet = new Set<string>();
    const dependencyEdges: DependencyEdge[] = [];
    const externalImportSet = new Set<string>();
    const unresolvedImports: UnresolvedImport[] = [];

    for (const file of sourceFiles) {
      const content = file.content ?? '';
      const parsed = this.parseFileAst(file.filePath, file.extension, content);

      totalImports += parsed.importCount;
      totalExports += parsed.exportCount;

      for (const specifier of parsed.moduleSpecifiers) {
        if (!this.isRelativeImport(specifier)) {
          externalImportSet.add(specifier);
          continue;
        }

        const targetFileId = this.resolveRelativeImport(
          file.filePath,
          specifier,
          filePathToId,
        );

        if (!targetFileId) {
          unresolvedImports.push({
            sourceFile: file.filePath,
            specifier,
          });
          continue;
        }

        if (targetFileId === file.id) {
          continue;
        }

        const edgeKey = `${file.id}:${targetFileId}`;
        if (!edgeSet.has(edgeKey)) {
          edgeSet.add(edgeKey);
          dependencyEdges.push({
            sourceFileId: file.id,
            targetFileId,
          });
        }
      }
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.dependency.deleteMany({ where: { projectId } });

      if (dependencyEdges.length > 0) {
        await tx.dependency.createMany({
          data: dependencyEdges.map((edge) => ({
            projectId,
            sourceFileId: edge.sourceFileId,
            targetFileId: edge.targetFileId,
          })),
        });
      }

      await tx.analysisResult.upsert({
        where: { projectId },
        update: {
          totalFiles: sourceFiles.length,
          totalImports,
          totalExports,
        },
        create: {
          projectId,
          totalFiles: sourceFiles.length,
          totalImports,
          totalExports,
        },
      });
    });

    let codeIntelligenceStatus: 'completed' | 'failed' = 'completed';
    try {
      await this.codeIntelligenceService.analyzeProject(projectId, {
        unresolvedImports,
      });
    } catch {
      codeIntelligenceStatus = 'failed';
    }

    return {
      projectId,
      totalFilesAnalyzed: sourceFiles.length,
      totalImports,
      totalExports,
      resolvedDependencies: dependencyEdges.length,
      externalImports: Array.from(externalImportSet).sort(),
      unresolvedImports,
      status: 'analyzed',
      codeIntelligenceStatus,
    };
  }

  private parseFileAst(
    filePath: string,
    extension: string,
    content: string,
  ): {
    importCount: number;
    exportCount: number;
    moduleSpecifiers: string[];
  } {
    const scriptKind = this.getScriptKind(extension);
    const sourceFile = ts.createSourceFile(
      filePath,
      content,
      ts.ScriptTarget.Latest,
      true,
      scriptKind,
    );

    let importCount = 0;
    let exportCount = 0;
    const moduleSpecifiers: string[] = [];

    for (const statement of sourceFile.statements) {
      if (ts.isImportDeclaration(statement)) {
        importCount += 1;
        if (ts.isStringLiteral(statement.moduleSpecifier)) {
          moduleSpecifiers.push(statement.moduleSpecifier.text);
        }
        continue;
      }

      if (ts.isExportDeclaration(statement)) {
        if (
          statement.moduleSpecifier &&
          ts.isStringLiteral(statement.moduleSpecifier)
        ) {
          moduleSpecifiers.push(statement.moduleSpecifier.text);
        }

        if (
          statement.exportClause &&
          ts.isNamedExports(statement.exportClause)
        ) {
          exportCount += statement.exportClause.elements.length;
        } else {
          exportCount += 1;
        }
        continue;
      }

      if (ts.isExportAssignment(statement)) {
        exportCount += 1;
        continue;
      }

      if (this.hasExportModifier(statement)) {
        if (ts.isVariableStatement(statement)) {
          exportCount += statement.declarationList.declarations.length;
        } else {
          exportCount += 1;
        }
      }
    }

    return { importCount, exportCount, moduleSpecifiers };
  }

  private getScriptKind(extension: string): ts.ScriptKind {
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

  private hasExportModifier(node: ts.Node): boolean {
    if (!ts.canHaveModifiers(node)) {
      return false;
    }
    const modifiers = ts.getModifiers(node);
    return (
      modifiers?.some((mod) => mod.kind === ts.SyntaxKind.ExportKeyword) ??
      false
    );
  }

  private isRelativeImport(specifier: string): boolean {
    return (
      specifier === '.' ||
      specifier === '..' ||
      specifier.startsWith('./') ||
      specifier.startsWith('../')
    );
  }

  private resolveRelativeImport(
    sourceFilePath: string,
    specifier: string,
    filePathToId: Map<string, string>,
  ): string | null {
    const sourceDir = path.posix.dirname(
      this.normalizePosixPath(sourceFilePath),
    );
    const candidateBase = path.posix.normalize(
      path.posix.join(sourceDir, specifier),
    );

    if (candidateBase.startsWith('..')) {
      return null;
    }

    // 1. Exact path match
    const exactMatch = filePathToId.get(candidateBase);
    if (exactMatch) {
      return exactMatch;
    }

    // 2. TypeScript ESM style (e.g. './helper.js' -> './helper.ts')
    if (candidateBase.endsWith('.js') || candidateBase.endsWith('.jsx')) {
      const withoutExt = candidateBase.replace(/\.(jsx?)$/, '');
      for (const ext of SUPPORTED_EXTENSIONS) {
        const matched = filePathToId.get(`${withoutExt}${ext}`);
        if (matched) {
          return matched;
        }
      }
    }

    // 3. Extensionless file import (e.g. './helper' -> './helper.ts')
    for (const ext of SUPPORTED_EXTENSIONS) {
      const matched = filePathToId.get(`${candidateBase}${ext}`);
      if (matched) {
        return matched;
      }
    }

    // 4. Directory index import (e.g. './utils' -> './utils/index.ts')
    for (const ext of SUPPORTED_EXTENSIONS) {
      const matched = filePathToId.get(
        path.posix.join(candidateBase, `index${ext}`),
      );
      if (matched) {
        return matched;
      }
    }

    return null;
  }

  private normalizePosixPath(filePath: string): string {
    return filePath.replace(/\\/g, '/').replace(/^\.\//, '');
  }

  async getProjectGraph(projectId: string): Promise<ProjectGraphResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }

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
        },
        orderBy: { filePath: 'asc' },
      }),
      this.prisma.dependency.findMany({
        where: {
          projectId,
          targetFileId: { not: null },
        },
        select: {
          id: true,
          sourceFileId: true,
          targetFileId: true,
        },
        orderBy: { id: 'asc' },
      }),
    ]);

    return {
      projectId: project.id,
      projectName: project.name,
      nodes: sourceFiles,
      edges: dependencies
        .filter(
          (dep): dep is { id: string; sourceFileId: string; targetFileId: string } =>
            dep.targetFileId !== null,
        )
        .map((dep) => ({
          id: dep.id,
          source: dep.sourceFileId,
          target: dep.targetFileId,
        })),
    };
  }

  async getProjectArchitecture(
    projectId: string,
  ): Promise<ProjectArchitectureResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }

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
        },
        orderBy: { filePath: 'asc' },
      }),
      this.prisma.dependency.findMany({
        where: {
          projectId,
          targetFileId: { not: null },
        },
        select: {
          sourceFileId: true,
          targetFileId: true,
        },
      }),
    ]);

    const extensionCounts: Record<string, number> = {};
    const folderSet = new Set<string>();
    const fileFolderMap = new Map<string, string>();

    const rootNode: ArchitectureFolderNode = {
      name: project.name,
      path: '',
      fileCount: 0,
      directFileCount: 0,
      files: [],
      folders: [],
    };

    for (const file of sourceFiles) {
      extensionCounts[file.extension] =
        (extensionCounts[file.extension] ?? 0) + 1;

      const normalized = this.normalizePosixPath(file.filePath);
      const parts = normalized.split('/').filter(Boolean);
      const fileName = parts[parts.length - 1] ?? normalized;
      const folderParts = parts.slice(0, -1);
      const folderPath = folderParts.join('/') || '(root)';
      fileFolderMap.set(file.id, folderPath);

      let current = rootNode;
      let runningPath = '';
      for (const segment of folderParts) {
        runningPath = runningPath ? `${runningPath}/${segment}` : segment;
        folderSet.add(runningPath);

        let child = current.folders.find((f) => f.name === segment);
        if (!child) {
          child = {
            name: segment,
            path: runningPath,
            fileCount: 0,
            directFileCount: 0,
            files: [],
            folders: [],
          };
          current.folders.push(child);
        }
        current = child;
      }

      current.files.push({
        id: file.id,
        name: fileName,
        filePath: normalized,
        extension: file.extension,
      });
      current.directFileCount += 1;
    }

    this.computeRecursiveFileCounts(rootNode);

    const depCounts = new Map<string, FolderDependencySummary>();
    for (const dep of dependencies) {
      if (!dep.targetFileId) continue;
      const sourceFolder = fileFolderMap.get(dep.sourceFileId);
      const targetFolder = fileFolderMap.get(dep.targetFileId);
      if (!sourceFolder || !targetFolder) continue;

      const key = `${sourceFolder}::${targetFolder}`;
      const existing = depCounts.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        depCounts.set(key, {
          sourceFolder,
          targetFolder,
          count: 1,
        });
      }
    }

    const folderDependencies = Array.from(depCounts.values()).sort(
      (a, b) =>
        b.count - a.count ||
        a.sourceFolder.localeCompare(b.sourceFolder) ||
        a.targetFolder.localeCompare(b.targetFolder),
    );

    return {
      projectId: project.id,
      projectName: project.name,
      totalFiles: sourceFiles.length,
      totalFolders: folderSet.size,
      extensionCounts,
      tree: rootNode,
      folderDependencies,
    };
  }

  private computeRecursiveFileCounts(node: ArchitectureFolderNode): number {
    let total = node.directFileCount;
    for (const child of node.folders) {
      total += this.computeRecursiveFileCounts(child);
    }
    node.fileCount = total;
    return total;
  }

  async getCircularDependencies(
    projectId: string,
  ): Promise<CircularDependenciesResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    const [sourceFiles, dependencies] = await Promise.all([
      this.prisma.sourceFile.findMany({
        where: { projectId },
        select: { id: true, filePath: true },
        orderBy: { filePath: 'asc' },
      }),
      this.prisma.dependency.findMany({
        where: {
          projectId,
          targetFileId: { not: null },
        },
        select: {
          sourceFileId: true,
          targetFileId: true,
        },
      }),
    ]);

    if (sourceFiles.length === 0) {
      return {
        projectId,
        totalCycles: 0,
        cycles: [],
      };
    }

    const filePathById = new Map(sourceFiles.map((f) => [f.id, f.filePath]));
    const adj = new Map<string, string[]>();
    for (const file of sourceFiles) {
      adj.set(file.id, []);
    }

    for (const dep of dependencies) {
      if (!dep.targetFileId) continue;
      if (!filePathById.has(dep.sourceFileId) || !filePathById.has(dep.targetFileId)) {
        continue;
      }
      const neighbors = adj.get(dep.sourceFileId);
      if (neighbors && !neighbors.includes(dep.targetFileId)) {
        neighbors.push(dep.targetFileId);
      }
    }

    for (const neighbors of adj.values()) {
      neighbors.sort((a, b) =>
        (filePathById.get(a) ?? a).localeCompare(filePathById.get(b) ?? b),
      );
    }

    const sccs = this.findStronglyConnectedComponents(
      sourceFiles.map((f) => f.id),
      adj,
    );

    const cyclicGroups = sccs
      .filter((scc) => {
        if (scc.length > 1) return true;
        const single = scc[0];
        return single ? (adj.get(single)?.includes(single) ?? false) : false;
      })
      .map((scc) => {
        const sortedIds = [...scc].sort((a, b) =>
          (filePathById.get(a) ?? a).localeCompare(filePathById.get(b) ?? b),
        );
        const files = sortedIds.map((id) => filePathById.get(id) ?? id);
        const cycleIds = this.findRepresentativeCyclePath(sortedIds, adj);
        const cyclePath = cycleIds.map((id) => filePathById.get(id) ?? id);

        return {
          fileIds: sortedIds,
          files,
          cyclePath,
        };
      })
      .sort((a, b) => (a.files[0] ?? '').localeCompare(b.files[0] ?? ''))
      .map((group, index) => ({
        id: `cycle-${index + 1}`,
        ...group,
      }));

    return {
      projectId,
      totalCycles: cyclicGroups.length,
      cycles: cyclicGroups,
    };
  }

  /**
   * Tarjan's Strongly Connected Components (SCC) algorithm.
   */
  private findStronglyConnectedComponents(
    nodeIds: string[],
    adj: Map<string, string[]>,
  ): string[][] {
    let index = 0;
    const indices = new Map<string, number>();
    const lowlink = new Map<string, number>();
    const onStack = new Set<string>();
    const stack: string[] = [];
    const sccs: string[][] = [];

    const strongConnect = (v: string) => {
      indices.set(v, index);
      lowlink.set(v, index);
      index += 1;
      stack.push(v);
      onStack.add(v);

      for (const w of adj.get(v) ?? []) {
        if (!indices.has(w)) {
          strongConnect(w);
          lowlink.set(v, Math.min(lowlink.get(v)!, lowlink.get(w)!));
        } else if (onStack.has(w)) {
          lowlink.set(v, Math.min(lowlink.get(v)!, indices.get(w)!));
        }
      }

      if (lowlink.get(v) === indices.get(v)) {
        const component: string[] = [];
        while (stack.length > 0) {
          const w = stack.pop()!;
          onStack.delete(w);
          component.push(w);
          if (w === v) break;
        }
        sccs.push(component);
      }
    };

    for (const id of nodeIds) {
      if (!indices.has(id)) {
        strongConnect(id);
      }
    }

    return sccs;
  }

  /**
   * Finds a shortest directed cycle inside an SCC starting from its first node.
   */
  private findRepresentativeCyclePath(
    sccIds: string[],
    adj: Map<string, string[]>,
  ): string[] {
    const start = sccIds[0];
    if (!start) return [];

    const sccSet = new Set(sccIds);
    const parent = new Map<string, string>();
    const visited = new Set<string>();
    const queue: string[] = [start];
    visited.add(start);

    while (queue.length > 0) {
      const current = queue.shift()!;
      for (const next of adj.get(current) ?? []) {
        if (!sccSet.has(next)) continue;

        if (next === start) {
          const pathIds = [start];
          let cursor = current;
          const reversed: string[] = [];
          while (cursor !== start) {
            reversed.push(cursor);
            cursor = parent.get(cursor)!;
          }
          reversed.reverse();
          pathIds.push(...reversed, start);
          return pathIds;
        }

        if (!visited.has(next)) {
          visited.add(next);
          parent.set(next, current);
          queue.push(next);
        }
      }
    }

    return sccIds;
  }

  async getChangeImpact(
    projectId: string,
    fileId: string,
  ): Promise<ChangeImpactResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }
    if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
      throw new BadRequestException('Invalid fileId format.');
    }

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    const selectedFile = await this.prisma.sourceFile.findFirst({
      where: { id: fileId, projectId },
      select: { id: true, filePath: true, extension: true },
    });
    if (!selectedFile) {
      throw new NotFoundException(
        `Source file "${fileId}" not found in project "${projectId}".`,
      );
    }

    const [sourceFiles, dependencies] = await Promise.all([
      this.prisma.sourceFile.findMany({
        where: { projectId },
        select: { id: true, filePath: true, extension: true },
      }),
      this.prisma.dependency.findMany({
        where: {
          projectId,
          targetFileId: { not: null },
        },
        select: {
          sourceFileId: true,
          targetFileId: true,
        },
      }),
    ]);

    const fileById = new Map(sourceFiles.map((f) => [f.id, f]));
    // Reverse adjacency: targetFileId -> importing sourceFileIds
    const reverseAdj = new Map<string, string[]>();
    for (const file of sourceFiles) {
      reverseAdj.set(file.id, []);
    }

    for (const dep of dependencies) {
      if (!dep.targetFileId) continue;
      if (!fileById.has(dep.sourceFileId) || !fileById.has(dep.targetFileId)) {
        continue;
      }
      const dependents = reverseAdj.get(dep.targetFileId);
      if (dependents && !dependents.includes(dep.sourceFileId)) {
        dependents.push(dep.sourceFileId);
      }
    }

    const visited = new Set<string>([fileId]);
    const queue: Array<{ id: string; distance: number }> = [
      { id: fileId, distance: 0 },
    ];
    const directDependents: ImpactedFileItem[] = [];
    const indirectDependents: ImpactedFileItem[] = [];
    const allImpactedFiles: ImpactedFileItem[] = [];

    let head = 0;
    while (head < queue.length) {
      const current = queue[head++];
      for (const dependentId of reverseAdj.get(current.id) ?? []) {
        if (visited.has(dependentId)) {
          continue;
        }
        visited.add(dependentId);

        const fileInfo = fileById.get(dependentId);
        if (!fileInfo) continue;

        const distance = current.distance + 1;
        const item: ImpactedFileItem = {
          id: fileInfo.id,
          filePath: fileInfo.filePath,
          extension: fileInfo.extension,
          distance,
        };

        allImpactedFiles.push(item);
        if (distance === 1) {
          directDependents.push(item);
        } else {
          indirectDependents.push(item);
        }

        queue.push({ id: dependentId, distance });
      }
    }

    const sortItems = (a: ImpactedFileItem, b: ImpactedFileItem) =>
      a.distance - b.distance || a.filePath.localeCompare(b.filePath);

    directDependents.sort(sortItems);
    indirectDependents.sort(sortItems);
    allImpactedFiles.sort(sortItems);

    return {
      projectId,
      selectedFile,
      directDependents,
      indirectDependents,
      allImpactedFiles,
      totalImpactedFiles: allImpactedFiles.length,
    };
  }

  async getProjectStatistics(
    projectId: string,
  ): Promise<ProjectStatisticsResult> {
    if (!projectId || !/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      throw new BadRequestException('Invalid projectId format.');
    }

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, name: true },
    });
    if (!project) {
      throw new NotFoundException(`Project "${projectId}" not found.`);
    }

    const [sourceFiles, dependencies, analysisResult] = await Promise.all([
      this.prisma.sourceFile.findMany({
        where: { projectId },
        select: { id: true, filePath: true, extension: true },
        orderBy: { filePath: 'asc' },
      }),
      this.prisma.dependency.findMany({
        where: {
          projectId,
          targetFileId: { not: null },
        },
        select: {
          sourceFileId: true,
          targetFileId: true,
        },
      }),
      this.prisma.analysisResult.findUnique({
        where: { projectId },
        select: { totalImports: true, totalExports: true },
      }),
    ]);

    const extensionCounts: Record<string, number> = {};
    const folderSet = new Set<string>();
    const fileById = new Map(sourceFiles.map((f) => [f.id, f]));
    const incomingCounts = new Map<string, number>();
    const outgoingCounts = new Map<string, number>();

    for (const file of sourceFiles) {
      extensionCounts[file.extension] =
        (extensionCounts[file.extension] ?? 0) + 1;

      const normalized = this.normalizePosixPath(file.filePath);
      const parts = normalized.split('/').filter(Boolean);
      const folderParts = parts.slice(0, -1);
      let runningPath = '';
      for (const segment of folderParts) {
        runningPath = runningPath ? `${runningPath}/${segment}` : segment;
        folderSet.add(runningPath);
      }
    }

    for (const dep of dependencies) {
      if (!dep.targetFileId) continue;
      if (fileById.has(dep.sourceFileId)) {
        outgoingCounts.set(
          dep.sourceFileId,
          (outgoingCounts.get(dep.sourceFileId) ?? 0) + 1,
        );
      }
      if (fileById.has(dep.targetFileId)) {
        incomingCounts.set(
          dep.targetFileId,
          (incomingCounts.get(dep.targetFileId) ?? 0) + 1,
        );
      }
    }

    const toTopList = (counts: Map<string, number>): FileDependencyRankItem[] =>
      Array.from(counts.entries())
        .filter(([, count]) => count > 0)
        .map(([id, count]) => {
          const file = fileById.get(id)!;
          return {
            id: file.id,
            filePath: file.filePath,
            extension: file.extension,
            count,
          };
        })
        .sort(
          (a, b) => b.count - a.count || a.filePath.localeCompare(b.filePath),
        )
        .slice(0, 5);

    return {
      projectId: project.id,
      projectName: project.name,
      totalFiles: sourceFiles.length,
      totalFolders: folderSet.size,
      extensionCounts,
      totalDependencies: dependencies.length,
      totalImports: analysisResult?.totalImports ?? 0,
      totalExports: analysisResult?.totalExports ?? 0,
      hasAnalysisResult: analysisResult !== null,
      topImportedFiles: toTopList(incomingCounts),
      topOutgoingFiles: toTopList(outgoingCounts),
    };
  }
}
