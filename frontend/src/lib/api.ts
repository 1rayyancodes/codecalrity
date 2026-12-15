export interface HealthResponse {
  status: string;
  message: string;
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

export interface ProjectGraphResponse {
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

export interface ProjectArchitectureResponse {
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

export interface CircularDependenciesResponse {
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

export interface ChangeImpactResponse {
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

export interface ProjectStatisticsResponse {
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

export interface UploadProjectResponse {
  projectId: string;
  projectName: string;
  status: 'uploaded';
  extractedFiles: number;
}

export interface ScanProjectResponse {
  projectId: string;
  totalFiles: number;
  countsByExtension: Record<string, number>;
  totalFolders: number;
  status: 'scanned';
}

export interface AnalyzeProjectResponse {
  projectId: string;
  totalFilesAnalyzed: number;
  totalImports: number;
  totalExports: number;
  resolvedDependencies: number;
  externalImports: string[];
  unresolvedImports: Array<{ sourceFile: string; specifier: string }>;
  status: 'analyzed';
}

export type ProjectStatus = 'uploaded' | 'scanned' | 'analyzed';

export interface RecentProjectItem {
  id: string;
  name: string;
  createdAt: string;
  lastAnalyzedAt: string | null;
  totalFiles: number;
  status: ProjectStatus;
}

export interface HideProjectResponse {
  projectId: string;
  hidden: boolean;
  message: string;
}

export interface DeleteProjectResponse {
  projectId: string;
  deleted: boolean;
  message: string;
}

export type IntelligenceCategory = 'complexity' | 'quality' | 'structure';
export type IntelligenceSeverity = 'High' | 'Medium' | 'Low';

export interface CodeIntelligenceFindingItem {
  id: string;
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
  findings: CodeIntelligenceFindingItem[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

/**
 * Fetches JSON from the NestJS backend API.
 */
export async function fetchFromBackend<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

/**
 * Checks backend connectivity via GET /api/health.
 */
export function getBackendHealth(): Promise<HealthResponse> {
  return fetchFromBackend<HealthResponse>('/api/health');
}

/**
 * Fetches dependency graph nodes and edges for a project.
 */
export function getProjectGraph(
  projectId: string,
): Promise<ProjectGraphResponse> {
  return fetchFromBackend<ProjectGraphResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/graph`,
  );
}

/**
 * Fetches hierarchical architecture overview and folder metrics for a project.
 */
export function getProjectArchitecture(
  projectId: string,
): Promise<ProjectArchitectureResponse> {
  return fetchFromBackend<ProjectArchitectureResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/architecture`,
  );
}

/**
 * Fetches detected circular dependency groups for a project.
 */
export function getProjectCircularDependencies(
  projectId: string,
): Promise<CircularDependenciesResponse> {
  return fetchFromBackend<CircularDependenciesResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/circular-dependencies`,
  );
}

/**
 * Fetches reverse dependency change impact for a specific source file.
 */
export function getChangeImpact(
  projectId: string,
  fileId: string,
): Promise<ChangeImpactResponse> {
  return fetchFromBackend<ChangeImpactResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/impact/${encodeURIComponent(fileId)}`,
  );
}

/**
 * Fetches codebase statistics for a project.
 */
export function getProjectStatistics(
  projectId: string,
): Promise<ProjectStatisticsResponse> {
  return fetchFromBackend<ProjectStatisticsResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/statistics`,
  );
}

async function requestJsonFromBackend<T>(
  path: string,
  init: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errBody = (await response.json()) as { message?: string | string[] };
      if (Array.isArray(errBody.message)) {
        message = errBody.message.join(', ');
      } else if (typeof errBody.message === 'string' && errBody.message) {
        message = errBody.message;
      }
    } catch {
      // Fallback to status message
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

async function postJsonToBackend<T>(
  path: string,
  body?: BodyInit,
): Promise<T> {
  return requestJsonFromBackend<T>(path, {
    method: 'POST',
    body,
  });
}

/**
 * Uploads a ZIP project archive to POST /api/projects/upload.
 */
export function uploadProjectZip(
  file: File,
  projectName?: string,
): Promise<UploadProjectResponse> {
  const formData = new FormData();
  formData.append('file', file);
  const trimmedName = projectName?.trim();
  if (trimmedName) {
    formData.append('name', trimmedName);
  }
  return postJsonToBackend<UploadProjectResponse>(
    '/api/projects/upload',
    formData,
  );
}

/**
 * Triggers codebase scanning via POST /api/projects/:projectId/scan.
 */
export function scanProject(projectId: string): Promise<ScanProjectResponse> {
  return postJsonToBackend<ScanProjectResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/scan`,
  );
}

/**
 * Triggers dependency analysis via POST /api/projects/:projectId/analyze.
 */
export function analyzeProject(
  projectId: string,
): Promise<AnalyzeProjectResponse> {
  return postJsonToBackend<AnalyzeProjectResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/analyze`,
  );
}

/**
 * Fetches non-hidden recent projects ordered newest first.
 */
export function getRecentProjects(): Promise<RecentProjectItem[]> {
  return fetchFromBackend<RecentProjectItem[]>('/api/projects');
}

/**
 * Hides a project from Recent Projects without deleting its data.
 */
export function hideProjectFromRecent(
  projectId: string,
): Promise<HideProjectResponse> {
  return requestJsonFromBackend<HideProjectResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/hide`,
    { method: 'PATCH' },
  );
}

/**
 * Permanently deletes a project, its DB records, and extracted files.
 */
export function deleteProjectPermanently(
  projectId: string,
): Promise<DeleteProjectResponse> {
  return requestJsonFromBackend<DeleteProjectResponse>(
    `/api/projects/${encodeURIComponent(projectId)}`,
    { method: 'DELETE' },
  );
}

/**
 * Fetches stored Code Intelligence report and findings for a project.
 */
export function getProjectIntelligence(
  projectId: string,
): Promise<CodeIntelligenceReportResponse> {
  return fetchFromBackend<CodeIntelligenceReportResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/intelligence`,
  );
}

/**
 * Runs or refreshes Code Intelligence analysis using existing scanned files.
 */
export function runProjectIntelligence(
  projectId: string,
): Promise<CodeIntelligenceReportResponse> {
  return postJsonToBackend<CodeIntelligenceReportResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/intelligence`,
  );
}

export interface AskHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AskProjectResponse {
  projectId: string;
  model: string;
  answer: string;
  referencedFiles: string[];
}

export interface PersistedChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  referencedFiles: string[];
  model: string | null;
  createdAt: string;
}

/**
 * Fetches persisted Ask CodeClarity chat history for a project.
 */
export function getProjectChatHistory(
  projectId: string,
): Promise<PersistedChatMessage[]> {
  return fetchFromBackend<PersistedChatMessage[]>(
    `/api/projects/${encodeURIComponent(projectId)}/ask/history`,
  );
}

/**
 * Clears persisted Ask CodeClarity chat history for a project.
 */
export function clearProjectChatHistory(
  projectId: string,
): Promise<{ projectId: string; cleared: boolean }> {
  return requestJsonFromBackend<{ projectId: string; cleared: boolean }>(
    `/api/projects/${encodeURIComponent(projectId)}/ask/history`,
    { method: 'DELETE' },
  );
}

/**
 * Asks a natural-language question about a project's codebase via Gemini.
 */
export function askProjectQuestion(
  projectId: string,
  question: string,
  history: AskHistoryMessage[] = [],
): Promise<AskProjectResponse> {
  return requestJsonFromBackend<AskProjectResponse>(
    `/api/projects/${encodeURIComponent(projectId)}/ask`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question, history }),
    },
  );
}
