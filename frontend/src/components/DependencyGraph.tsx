'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
  type ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Activity, GitBranch, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/StateView';
import {
  getChangeImpact,
  getProjectCircularDependencies,
  getProjectGraph,
  type ChangeImpactResponse,
  type CircularDependenciesResponse,
  type GraphEdgeData,
  type GraphNodeData,
  type ProjectGraphResponse,
} from '@/lib/api';

interface DependencyGraphProps {
  projectId: string;
  initialFileId?: string;
  initialFilePath?: string;
  initialLine?: number | null;
}

function normalizeFilePath(filePath: string): string {
  return filePath.replace(/\\/g, '/').replace(/^\.\//, '');
}

function computeLayeredPositions(
  rawNodes: GraphNodeData[],
  rawEdges: GraphEdgeData[],
): Map<string, { x: number; y: number }> {
  const incomingCount = new Map<string, number>();
  const outgoingMap = new Map<string, string[]>();

  for (const node of rawNodes) {
    incomingCount.set(node.id, 0);
    outgoingMap.set(node.id, []);
  }

  for (const edge of rawEdges) {
    if (incomingCount.has(edge.target)) {
      incomingCount.set(edge.target, (incomingCount.get(edge.target) ?? 0) + 1);
    }
    outgoingMap.get(edge.source)?.push(edge.target);
  }

  const levelMap = new Map<string, number>();
  const queue: string[] = [];

  for (const node of rawNodes) {
    if ((incomingCount.get(node.id) ?? 0) === 0) {
      levelMap.set(node.id, 0);
      queue.push(node.id);
    }
  }

  let head = 0;
  while (head < queue.length) {
    const currentId = queue[head++];
    const currentLevel = levelMap.get(currentId) ?? 0;

    for (const targetId of outgoingMap.get(currentId) ?? []) {
      const nextLevel = currentLevel + 1;
      const existing = levelMap.get(targetId);
      if (
        existing === undefined ||
        (nextLevel > existing && nextLevel <= rawNodes.length)
      ) {
        levelMap.set(targetId, nextLevel);
        queue.push(targetId);
      }
    }
  }

  for (const node of rawNodes) {
    if (!levelMap.has(node.id)) {
      levelMap.set(node.id, 0);
    }
  }

  const columns = new Map<number, GraphNodeData[]>();
  for (const node of rawNodes) {
    const level = levelMap.get(node.id) ?? 0;
    const list = columns.get(level) ?? [];
    list.push(node);
    columns.set(level, list);
  }

  const positions = new Map<string, { x: number; y: number }>();
  const colSpacing = 300;
  const rowSpacing = 115;

  for (const [level, group] of columns.entries()) {
    group.forEach((node, rowIndex) => {
      positions.set(node.id, {
        x: level * colSpacing + 40,
        y: rowIndex * rowSpacing + 40,
      });
    });
  }

  return positions;
}

const BASE_NODE_STYLE = {
  borderRadius: '8px',
  border: '1px solid #2a3447',
  background: '#111724',
  color: '#f1f5f9',
  padding: '10px 14px',
  fontSize: '12px',
  fontWeight: 500,
  width: 240,
};

export default function DependencyGraph({
  projectId,
  initialFileId,
  initialFilePath,
  initialLine = null,
}: DependencyGraphProps) {
  const [graphData, setGraphData] = useState<ProjectGraphResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [focusedLine, setFocusedLine] = useState<number | null>(null);
  const [rfInstance, setRfInstance] = useState<ReactFlowInstance | null>(null);
  const centeredSelectionKeyRef = useRef<string | null>(null);
  const initialMatchedNodeIdRef = useRef<string | null>(null);
  const [selectedCycleId, setSelectedCycleId] = useState<string | null>(null);
  const [cyclesData, setCyclesData] =
    useState<CircularDependenciesResponse | null>(null);
  const [cyclesLoading, setCyclesLoading] = useState(true);
  const [cyclesError, setCyclesError] = useState<string | null>(null);
  const [impactData, setImpactData] = useState<ChangeImpactResponse | null>(
    null,
  );
  const [impactLoading, setImpactLoading] = useState(false);
  const [impactError, setImpactError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  useEffect(() => {
    let cancelled = false;

    async function fetchGraph() {
      const [graphResult, cyclesResult] = await Promise.allSettled([
        getProjectGraph(projectId),
        getProjectCircularDependencies(projectId),
      ]);

      if (cancelled) return;

      if (graphResult.status === 'fulfilled') {
        const data = graphResult.value;
        setGraphData(data);

        const matchedInitialNode = initialFileId
          ? data.nodes.find((n) => n.id === initialFileId)
          : initialFilePath
            ? data.nodes.find(
                (n) =>
                  normalizeFilePath(n.filePath) ===
                  normalizeFilePath(initialFilePath),
              )
            : undefined;

        const positions = computeLayeredPositions(data.nodes, data.edges);
        const flowNodes: Node[] = data.nodes.map((file) => ({
          id: file.id,
          position: positions.get(file.id) ?? { x: 0, y: 0 },
          selected: matchedInitialNode ? file.id === matchedInitialNode.id : false,
          data: {
            label: `${file.filePath} (${file.extension})`,
          },
          style: BASE_NODE_STYLE,
        }));

        const flowEdges: Edge[] = data.edges.map((dep) => ({
          id: dep.id,
          source: dep.source,
          target: dep.target,
          markerEnd: { type: MarkerType.ArrowClosed, color: '#64748b' },
          style: { stroke: '#475569', strokeWidth: 1.5 },
        }));

        setNodes(flowNodes);
        setEdges(flowEdges);
        if (matchedInitialNode) {
          initialMatchedNodeIdRef.current = matchedInitialNode.id;
          setSelectedNodeId(matchedInitialNode.id);
          setFocusedLine(initialLine ?? null);
        } else {
          initialMatchedNodeIdRef.current = null;
          setFocusedLine(null);
        }
        setError(null);
      } else {
        setError(
          graphResult.reason instanceof Error
            ? graphResult.reason.message
            : 'Failed to load dependency graph.',
        );
      }
      setLoading(false);

      if (cyclesResult.status === 'fulfilled') {
        setCyclesData(cyclesResult.value);
        setCyclesError(null);
      } else {
        setCyclesError(
          cyclesResult.reason instanceof Error
            ? cyclesResult.reason.message
            : 'Failed to load circular dependencies.',
        );
      }
      setCyclesLoading(false);
    }

    void fetchGraph();

    return () => {
      cancelled = true;
    };
  }, [
    projectId,
    initialFileId,
    initialFilePath,
    initialLine,
    reloadKey,
    setNodes,
    setEdges,
  ]);

  useEffect(() => {
    if (!rfInstance || nodes.length === 0) return;
    if (!initialFileId && !initialFilePath) return;

    const selectionKey = `${projectId}|${initialFileId ?? ''}|${initialFilePath ?? ''}`;
    if (centeredSelectionKeyRef.current === selectionKey) return;

    const targetId = initialMatchedNodeIdRef.current;
    if (!targetId) return;

    const targetNode = nodes.find((n) => n.id === targetId);
    if (!targetNode) return;

    centeredSelectionKeyRef.current = selectionKey;
    void rfInstance.setCenter(
      targetNode.position.x + 120,
      targetNode.position.y + 25,
      { zoom: 1.15, duration: 350 },
    );
  }, [rfInstance, nodes, projectId, initialFileId, initialFilePath]);

  const selectedCycle = useMemo(() => {
    if (!selectedCycleId || !cyclesData) return null;
    return cyclesData.cycles.find((c) => c.id === selectedCycleId) ?? null;
  }, [selectedCycleId, cyclesData]);

  const handleAnalyzeImpact = async (fileId: string) => {
    setSelectedCycleId(null);
    setImpactLoading(true);
    setImpactError(null);
    try {
      const result = await getChangeImpact(projectId, fileId);
      setImpactData(result);
    } catch (err) {
      setImpactError(
        err instanceof Error
          ? err.message
          : 'Failed to analyze change impact.',
      );
      setImpactData(null);
    } finally {
      setImpactLoading(false);
    }
  };

  const handleClearImpact = () => {
    setImpactData(null);
    setImpactError(null);
  };

  const styledNodes = useMemo(() => {
    if (impactData) {
      const directSet = new Set(impactData.directDependents.map((f) => f.id));
      const indirectSet = new Set(
        impactData.indirectDependents.map((f) => f.id),
      );
      const selectedId = impactData.selectedFile.id;

      return nodes.map((node) => {
        if (node.id === selectedId) {
          return {
            ...node,
            style: {
              ...BASE_NODE_STYLE,
              border: '2px solid #818cf8',
              background: '#1e1b4b',
              opacity: 1,
            },
          };
        }
        if (directSet.has(node.id)) {
          return {
            ...node,
            style: {
              ...BASE_NODE_STYLE,
              border: '2px solid #fb923c',
              background: '#271710',
              opacity: 1,
            },
          };
        }
        if (indirectSet.has(node.id)) {
          return {
            ...node,
            style: {
              ...BASE_NODE_STYLE,
              border: '2px solid #facc15',
              background: '#24200c',
              opacity: 1,
            },
          };
        }
        return {
          ...node,
          style: {
            ...BASE_NODE_STYLE,
            opacity: 0.3,
          },
        };
      });
    }

    if (selectedCycle) {
      const cycleSet = new Set(selectedCycle.fileIds);
      return nodes.map((node) => {
        const inCycle = cycleSet.has(node.id);
        return {
          ...node,
          style: {
            ...BASE_NODE_STYLE,
            border: inCycle ? '2px solid #fb7185' : '1px solid #2a3447',
            background: inCycle ? '#2a1219' : '#111724',
            opacity: inCycle ? 1 : 0.3,
          },
        };
      });
    }

    if (!selectedNodeId || !graphData) {
      return nodes;
    }

    const connectedIds = new Set<string>([selectedNodeId]);
    for (const edge of graphData.edges) {
      if (edge.source === selectedNodeId) connectedIds.add(edge.target);
      if (edge.target === selectedNodeId) connectedIds.add(edge.source);
    }

    return nodes.map((node) => {
      const isSelected = node.id === selectedNodeId;
      const isConnected = connectedIds.has(node.id);
      return {
        ...node,
        selected: isSelected,
        style: {
          ...BASE_NODE_STYLE,
          border: isSelected
            ? '2px solid #6366f1'
            : isConnected
              ? '2px solid #22d3ee'
              : '1px solid #2a3447',
          background: isSelected ? '#1a1f36' : '#111724',
          opacity: isConnected ? 1 : 0.35,
        },
      };
    });
  }, [nodes, selectedNodeId, selectedCycle, impactData, graphData]);

  const styledEdges = useMemo(() => {
    if (impactData) {
      const directSet = new Set(impactData.directDependents.map((f) => f.id));
      const impactedSet = new Set([
        impactData.selectedFile.id,
        ...impactData.allImpactedFiles.map((f) => f.id),
      ]);

      return edges.map((edge) => {
        const bothImpacted =
          impactedSet.has(edge.source) && impactedSet.has(edge.target);
        if (bothImpacted) {
          const isDirectEdge =
            edge.target === impactData.selectedFile.id &&
            directSet.has(edge.source);
          const color = isDirectEdge ? '#fb923c' : '#facc15';
          return {
            ...edge,
            animated: true,
            style: { stroke: color, strokeWidth: 2.5 },
            markerEnd: { type: MarkerType.ArrowClosed, color },
          };
        }
        return {
          ...edge,
          animated: false,
          style: { stroke: '#334155', strokeWidth: 1, opacity: 0.2 },
        };
      });
    }

    if (selectedCycle) {
      const cycleSet = new Set(selectedCycle.fileIds);
      return edges.map((edge) => {
        const inCycle = cycleSet.has(edge.source) && cycleSet.has(edge.target);
        if (inCycle) {
          return {
            ...edge,
            animated: true,
            style: { stroke: '#fb7185', strokeWidth: 2.5 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#fb7185' },
          };
        }
        return {
          ...edge,
          animated: false,
          style: { stroke: '#334155', strokeWidth: 1, opacity: 0.25 },
        };
      });
    }

    if (!selectedNodeId) {
      return edges;
    }

    return edges.map((edge) => {
      const isOutgoing = edge.source === selectedNodeId;
      const isIncoming = edge.target === selectedNodeId;

      if (isOutgoing) {
        return {
          ...edge,
          animated: true,
          style: { stroke: '#22d3ee', strokeWidth: 2.5 },
          markerEnd: { type: MarkerType.ArrowClosed, color: '#22d3ee' },
        };
      }

      if (isIncoming) {
        return {
          ...edge,
          animated: true,
          style: { stroke: '#818cf8', strokeWidth: 2.5 },
          markerEnd: { type: MarkerType.ArrowClosed, color: '#818cf8' },
        };
      }

      return {
        ...edge,
        animated: false,
        style: { stroke: '#334155', strokeWidth: 1, opacity: 0.25 },
      };
    });
  }, [edges, selectedNodeId, selectedCycle, impactData]);

  const selectedDetails = useMemo(() => {
    if (!selectedNodeId || !graphData) {
      return null;
    }

    const fileMap = new Map(graphData.nodes.map((n) => [n.id, n]));
    const file = fileMap.get(selectedNodeId);
    if (!file) {
      return null;
    }

    const incoming = graphData.edges
      .filter((e) => e.target === selectedNodeId)
      .map((e) => fileMap.get(e.source)?.filePath ?? e.source);

    const outgoing = graphData.edges
      .filter((e) => e.source === selectedNodeId)
      .map((e) => fileMap.get(e.target)?.filePath ?? e.target);

    return {
      file,
      incoming,
      outgoing,
    };
  }, [selectedNodeId, graphData]);

  if (loading) {
    return <LoadingState message="Loading dependency graph..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          setLoading(true);
          setError(null);
          setCyclesLoading(true);
          setCyclesError(null);
          setReloadKey((prev) => prev + 1);
        }}
      />
    );
  }

  if (!graphData || graphData.nodes.length === 0) {
    return (
      <EmptyState
        title="No scanned files found"
        description="Run a scan and dependency analysis on this project to generate its graph."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Compact Toolbar / Summary Bar */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-800 bg-[#0b0f17] text-indigo-400">
              <GitBranch className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">
                {graphData.projectName}
              </p>
              <p className="text-xs text-slate-400">
                {graphData.nodes.length} source files · {graphData.edges.length}{' '}
                resolved dependencies
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {impactData && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleClearImpact}
              >
                Clear Impact Highlight
              </Button>
            )}
            {selectedCycle && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setSelectedCycleId(null)}
              >
                Clear Cycle Highlight
              </Button>
            )}
            {graphData.edges.length === 0 && (
              <Badge variant="neutral">No internal dependencies</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Graph + Side Inspector */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <div className="h-[66vh] min-h-[440px] overflow-hidden rounded-lg border border-slate-800/90 bg-[#0e131d] lg:col-span-3">
          <ReactFlow
            nodes={styledNodes}
            edges={styledEdges}
            onInit={setRfInstance}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_event, node) => {
              setSelectedCycleId(null);
              setSelectedNodeId(node.id);
              setFocusedLine(
                node.id === initialMatchedNodeIdRef.current
                  ? initialLine
                  : null,
              );
            }}
            onPaneClick={() => {
              setSelectedNodeId(null);
              setSelectedCycleId(null);
              setFocusedLine(null);
            }}
            fitView={!initialFileId && !initialFilePath}
            nodesDraggable
          >
            <Background color="#1e293b" gap={18} />
            <Controls />
            <MiniMap
              nodeColor="#334155"
              maskColor="rgba(11, 15, 23, 0.75)"
            />
          </ReactFlow>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>File Inspector</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedDetails ? (
              <p className="text-xs leading-relaxed text-slate-400">
                Click any file node in the graph to inspect its incoming and
                outgoing dependencies or run a change impact analysis.
              </p>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <p className="text-[11px] text-slate-500">File Path</p>
                  <p className="mt-0.5 break-all font-mono font-medium text-slate-100">
                    {selectedDetails.file.filePath}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-slate-500">Extension</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <Badge variant="neutral">
                      {selectedDetails.file.extension}
                    </Badge>
                    {focusedLine !== null && (
                      <Badge variant="violet">Line {focusedLine}</Badge>
                    )}
                  </div>
                </div>

                <div>
                  <p className="font-medium text-indigo-400">
                    Incoming ({selectedDetails.incoming.length})
                  </p>
                  {selectedDetails.incoming.length === 0 ? (
                    <p className="mt-1 text-slate-500">None</p>
                  ) : (
                    <ul className="mt-1 space-y-1 font-mono text-slate-300">
                      {selectedDetails.incoming.map((item) => (
                        <li key={item} className="truncate" title={item}>
                          ← {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <p className="font-medium text-cyan-400">
                    Outgoing ({selectedDetails.outgoing.length})
                  </p>
                  {selectedDetails.outgoing.length === 0 ? (
                    <p className="mt-1 text-slate-500">None</p>
                  ) : (
                    <ul className="mt-1 space-y-1 font-mono text-slate-300">
                      {selectedDetails.outgoing.map((item) => (
                        <li key={item} className="truncate" title={item}>
                          → {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-3 border-t border-slate-800/80 pt-3">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      disabled={impactLoading}
                      onClick={() =>
                        void handleAnalyzeImpact(selectedDetails.file.id)
                      }
                    >
                      <Activity className="h-3.5 w-3.5" />
                      {impactLoading
                        ? 'Analyzing...'
                        : 'Analyze Change Impact'}
                    </Button>
                    {impactData && (
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={handleClearImpact}
                      >
                        Clear
                      </Button>
                    )}
                  </div>

                  {impactError && (
                    <p className="text-xs text-rose-400">
                      Error: {impactError}
                    </p>
                  )}

                  {impactData && (
                    <div className="space-y-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3">
                      <div>
                        <p className="font-semibold text-indigo-300">
                          Change Impact
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Total impacted files:{' '}
                          <span className="font-semibold text-white">
                            {impactData.totalImpactedFiles}
                          </span>
                        </p>
                      </div>

                      {impactData.totalImpactedFiles === 0 ? (
                        <p className="text-[11px] text-slate-400">
                          No other files depend on this file.
                        </p>
                      ) : (
                        <>
                          <div>
                            <p className="font-medium text-orange-300">
                              Direct ({impactData.directDependents.length})
                            </p>
                            {impactData.directDependents.length === 0 ? (
                              <p className="mt-0.5 text-slate-500">None</p>
                            ) : (
                              <ul className="mt-1 space-y-1 font-mono text-slate-200">
                                {impactData.directDependents.map((file) => (
                                  <li
                                    key={file.id}
                                    className="truncate"
                                    title={file.filePath}
                                  >
                                    • {file.filePath}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div>
                            <p className="font-medium text-yellow-300">
                              Indirect ({impactData.indirectDependents.length})
                            </p>
                            {impactData.indirectDependents.length === 0 ? (
                              <p className="mt-0.5 text-slate-500">None</p>
                            ) : (
                              <ul className="mt-1 space-y-1 font-mono text-slate-200">
                                {impactData.indirectDependents.map((file) => (
                                  <li
                                    key={file.id}
                                    className="truncate"
                                    title={file.filePath}
                                  >
                                    • {file.filePath} (d={file.distance})
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Circular Dependencies Panel */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-slate-400" />
            <div>
              <CardTitle>Circular Dependencies</CardTitle>
              <p className="text-xs text-slate-400">
                Select a detected cycle to highlight its files and edges in the
                graph
              </p>
            </div>
          </div>

          {!cyclesLoading && !cyclesError && cyclesData && (
            <Badge
              variant={cyclesData.totalCycles === 0 ? 'success' : 'danger'}
              dot
            >
              {cyclesData.totalCycles} detected
            </Badge>
          )}
        </CardHeader>

        <CardContent>
          {cyclesLoading && (
            <p className="text-xs text-slate-400">
              Checking for circular dependencies...
            </p>
          )}

          {!cyclesLoading && cyclesError && (
            <p className="text-xs text-rose-400">Error: {cyclesError}</p>
          )}

          {!cyclesLoading &&
            !cyclesError &&
            cyclesData &&
            cyclesData.totalCycles === 0 && (
              <p className="text-xs text-emerald-400">
                No circular dependencies detected in this project.
              </p>
            )}

          {!cyclesLoading &&
            !cyclesError &&
            cyclesData &&
            cyclesData.totalCycles > 0 && (
              <div className="space-y-2">
                {cyclesData.cycles.map((cycle, index) => {
                  const isSelected = selectedCycleId === cycle.id;
                  return (
                    <button
                      key={cycle.id}
                      type="button"
                      onClick={() => {
                        setImpactData(null);
                        setImpactError(null);
                        setSelectedNodeId(null);
                        setSelectedCycleId(isSelected ? null : cycle.id);
                      }}
                      className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                        isSelected
                          ? 'border-rose-500/60 bg-rose-500/10'
                          : 'border-slate-800 bg-[#0b0f17] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-rose-300">
                          Cycle #{index + 1} · {cycle.files.length} files
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {isSelected
                            ? 'Click to clear highlight'
                            : 'Click to highlight'}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-slate-200">
                        {cycle.cyclePath.join(' → ')}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
