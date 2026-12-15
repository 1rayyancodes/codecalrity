'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Folder, FolderOpen } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getProjectArchitecture,
  type ArchitectureFolderNode,
  type ProjectArchitectureResponse,
} from '@/lib/api';

interface ArchitectureOverviewProps {
  projectId: string;
}

function collectAllFolderPaths(node: ArchitectureFolderNode): string[] {
  const paths = [node.path];
  for (const child of node.folders) {
    paths.push(...collectAllFolderPaths(child));
  }
  return paths;
}

function findFolderByPath(
  node: ArchitectureFolderNode,
  targetPath: string,
): ArchitectureFolderNode | null {
  if (node.path === targetPath) {
    return node;
  }
  for (const child of node.folders) {
    const found = findFolderByPath(child, targetPath);
    if (found) {
      return found;
    }
  }
  return null;
}

interface FolderTreeItemProps {
  node: ArchitectureFolderNode;
  depth: number;
  expandedPaths: Set<string>;
  selectedPath: string;
  onToggleExpand: (folderPath: string) => void;
  onSelectFolder: (folderPath: string) => void;
}

function FolderTreeItem({
  node,
  depth,
  expandedPaths,
  selectedPath,
  onToggleExpand,
  onSelectFolder,
}: FolderTreeItemProps) {
  const isExpanded = expandedPaths.has(node.path);
  const isSelected = selectedPath === node.path;
  const hasChildren = node.folders.length > 0;

  return (
    <div>
      <div
        className={`flex items-center justify-between rounded-md px-2 py-1.5 text-xs transition-colors ${
          isSelected
            ? 'bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30'
            : 'text-slate-300 hover:bg-slate-800/60'
        }`}
        style={{ paddingLeft: `${depth * 14 + 8}px` }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          {hasChildren ? (
            <button
              type="button"
              onClick={() => onToggleExpand(node.path)}
              aria-label={isExpanded ? 'Collapse folder' : 'Expand folder'}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
            </button>
          ) : (
            <span className="inline-block w-5 shrink-0" />
          )}

          {isExpanded && hasChildren ? (
            <FolderOpen className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          ) : (
            <Folder className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          )}

          <button
            type="button"
            onClick={() => onSelectFolder(node.path)}
            className="truncate text-left font-medium"
          >
            {node.path === '' ? `${node.name} (root)` : node.name}
          </button>
        </div>

        <span className="ml-2 shrink-0 rounded bg-[#0b0f17] px-1.5 py-0.5 font-mono text-[11px] text-slate-400">
          {node.fileCount}
        </span>
      </div>

      {hasChildren && isExpanded && (
        <div className="mt-0.5 space-y-0.5">
          {node.folders.map((child) => (
            <FolderTreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              expandedPaths={expandedPaths}
              selectedPath={selectedPath}
              onToggleExpand={onToggleExpand}
              onSelectFolder={onSelectFolder}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ArchitectureOverview({
  projectId,
}: ArchitectureOverviewProps) {
  const [data, setData] = useState<ProjectArchitectureResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(
    () => new Set(['']),
  );
  const [selectedFolderPath, setSelectedFolderPath] = useState<string>('');

  useEffect(() => {
    let cancelled = false;

    async function fetchArchitecture() {
      try {
        const result = await getProjectArchitecture(projectId);
        if (cancelled) return;

        setData(result);
        setExpandedPaths(new Set(collectAllFolderPaths(result.tree)));
        setSelectedFolderPath(
          result.tree.folders[0]?.path ?? result.tree.path,
        );
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load architecture overview.',
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchArchitecture();

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  const selectedFolder = useMemo(() => {
    if (!data) return null;
    return findFolderByPath(data.tree, selectedFolderPath) ?? data.tree;
  }, [data, selectedFolderPath]);

  const extensionEntries = useMemo(() => {
    if (!data || data.totalFiles === 0) return [];
    return Object.entries(data.extensionCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([ext, count]) => ({
        ext,
        count,
        pct: Math.round((count / data.totalFiles) * 100),
      }));
  }, [data]);

  const handleToggleExpand = (folderPath: string) => {
    setExpandedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(folderPath)) {
        next.delete(folderPath);
      } else {
        next.add(folderPath);
      }
      return next;
    });
  };

  if (loading) {
    return <LoadingState message="Loading architecture overview..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          setLoading(true);
          setError(null);
          setReloadKey((prev) => prev + 1);
        }}
      />
    );
  }

  if (!data || data.totalFiles === 0) {
    return (
      <EmptyState
        title="No scanned files found"
        description="Run a scan on this project to inspect its folder architecture."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Compact Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Total Source Files</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalFiles}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">Total Folders</p>
            <p className="mt-1 text-2xl font-semibold text-white">
              {data.totalFolders}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-slate-400">File-Type Breakdown</p>
            <div className="mt-2 space-y-1.5">
              {extensionEntries.map((item) => (
                <div key={item.ext} className="flex items-center gap-2 text-xs">
                  <span className="w-10 font-mono text-slate-300">
                    {item.ext}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-slate-400">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Folder Tree + Selected Folder Files */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Folder Tree</CardTitle>
            <span className="text-[11px] text-slate-500">
              Select to inspect
            </span>
          </CardHeader>
          <CardContent className="p-3">
            <FolderTreeItem
              node={data.tree}
              depth={0}
              expandedPaths={expandedPaths}
              selectedPath={selectedFolder?.path ?? ''}
              onToggleExpand={handleToggleExpand}
              onSelectFolder={setSelectedFolderPath}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              {selectedFolder?.path
                ? `Folder: ${selectedFolder.path}`
                : `${data.projectName} (root)`}
            </CardTitle>
            <p className="mt-0.5 text-xs text-slate-400">
              {selectedFolder?.directFileCount ?? 0} direct files ·{' '}
              {selectedFolder?.fileCount ?? 0} total files including subfolders
            </p>
          </CardHeader>

          <CardContent>
            {!selectedFolder || selectedFolder.files.length === 0 ? (
              <p className="text-xs text-slate-400">
                No source files directly inside this folder.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/70">
                {selectedFolder.files.map((file) => (
                  <li
                    key={file.id}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono font-medium text-slate-100">
                        {file.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-slate-500">
                        {file.filePath}
                      </p>
                    </div>
                    <Badge variant="neutral">{file.extension}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Folder Dependencies */}
      <Card>
        <CardHeader>
          <CardTitle>Folder Dependencies</CardTitle>
        </CardHeader>
        <CardContent>
          {data.folderDependencies.length === 0 ? (
            <p className="text-xs text-slate-400">
              No resolved folder dependencies found.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {data.folderDependencies.map((dep) => (
                <div
                  key={`${dep.sourceFolder}->${dep.targetFolder}`}
                  className="flex items-center justify-between rounded-md border border-slate-800 bg-[#0b0f17] px-3 py-2 text-xs"
                >
                  <span className="truncate font-mono text-slate-200">
                    {dep.sourceFolder} → {dep.targetFolder}
                  </span>
                  <Badge variant="cyan">{dep.count}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
