'use client';

import { useRouter } from 'next/navigation';
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileArchive,
  Loader2,
  Upload,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import {
  analyzeProject,
  scanProject,
  uploadProjectZip,
} from '@/lib/api';

const MAX_ZIP_BYTES = 50 * 1024 * 1024; // 50 MB

type UploadStage =
  | 'idle'
  | 'uploading'
  | 'scanning'
  | 'analyzing'
  | 'completed'
  | 'error';

type PipelineStep = 'upload' | 'scan' | 'analyze';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ProjectUploadCard() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [projectName, setProjectName] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [stage, setStage] = useState<UploadStage>('idle');
  const [failedStep, setFailedStep] = useState<PipelineStep | null>(null);
  const [uploadedProjectId, setUploadedProjectId] = useState<string | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isProcessing =
    stage === 'uploading' || stage === 'scanning' || stage === 'analyzing';

  const validateAndSelectFile = (file: File | undefined) => {
    if (!file) return;

    const isZip = file.name.toLowerCase().endsWith('.zip');
    if (!isZip) {
      setErrorMessage('Only .zip archive files are supported.');
      setStage('error');
      setFailedStep(null);
      return;
    }

    if (file.size === 0) {
      setErrorMessage('The selected ZIP file is empty.');
      setStage('error');
      setFailedStep(null);
      return;
    }

    if (file.size > MAX_ZIP_BYTES) {
      setErrorMessage(
        `File size (${formatFileSize(file.size)}) exceeds the 50 MB limit.`,
      );
      setStage('error');
      setFailedStep(null);
      return;
    }

    setSelectedFile(file);
    setProjectName(file.name.replace(/\.zip$/i, ''));
    setErrorMessage(null);
    setStage('idle');
    setFailedStep(null);
    setUploadedProjectId(null);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    validateAndSelectFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    if (isProcessing) return;
    validateAndSelectFile(event.dataTransfer.files?.[0]);
  };

  const handleRemoveFile = () => {
    if (isProcessing) return;
    setSelectedFile(null);
    setProjectName('');
    setErrorMessage(null);
    setStage('idle');
    setFailedStep(null);
    setUploadedProjectId(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const runPipeline = async (startFrom: PipelineStep = 'upload') => {
    if (!selectedFile || isProcessing) return;

    setErrorMessage(null);
    let currentStep: PipelineStep = startFrom;
    let activeProjectId = uploadedProjectId;

    try {
      if (startFrom === 'upload' || !activeProjectId) {
        currentStep = 'upload';
        setStage('uploading');
        const uploadResult = await uploadProjectZip(selectedFile, projectName);
        activeProjectId = uploadResult.projectId;
        setUploadedProjectId(activeProjectId);
      }

      if (currentStep === 'upload' || startFrom === 'scan') {
        currentStep = 'scan';
        setStage('scanning');
        await scanProject(activeProjectId);
      }

      currentStep = 'analyze';
      setStage('analyzing');
      await analyzeProject(activeProjectId);

      setStage('completed');
      setFailedStep(null);
      router.push(`/projects/${encodeURIComponent(activeProjectId)}/graph`);
    } catch (err) {
      const stepLabels: Record<PipelineStep, string> = {
        upload: 'Uploading ZIP',
        scan: 'Scanning source files',
        analyze: 'Analyzing dependencies',
      };
      const detail =
        err instanceof Error ? err.message : 'Unexpected error occurred.';
      setFailedStep(currentStep);
      setStage('error');
      setErrorMessage(`${stepLabels[currentStep]} failed: ${detail}`);
    }
  };

  const stageLabel =
    stage === 'uploading'
      ? 'Uploading ZIP...'
      : stage === 'scanning'
        ? 'Scanning source files...'
        : stage === 'analyzing'
          ? 'Analyzing dependencies...'
          : stage === 'completed'
            ? 'Analysis completed!'
            : null;

  return (
    <Card className="border-[#22304A] bg-[#131C2B]">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Upload Project Archive
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Select or drop a .zip archive to scan and analyze
            </p>
          </div>
          <Badge variant="violet">Max 50 MB</Badge>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".zip,application/zip,application/x-zip-compressed"
          onChange={handleFileChange}
          disabled={isProcessing}
          className="sr-only"
          aria-label="Select ZIP project archive"
        />

        {/* Drag-and-drop zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!isProcessing) setIsDragging(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
          }}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-5 text-center transition-colors duration-150 ${
            isDragging
              ? 'border-[#8B7CFF] bg-[#8B7CFF]/10'
              : 'border-[#22304A] bg-[#090D16] hover:border-[#4F8CFF]/60'
          }`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#22304A] bg-[#101725] text-[#8B7CFF]">
            <Upload className="h-4 w-4" />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-[#F1F5F9]">
              Drag and drop your{' '}
              <span className="font-mono text-[#4F8CFF]">.zip</span> file here
            </p>
            <p className="font-mono text-[11px] text-[#94A3B8]">
              Supports .js · .jsx · .ts · .tsx
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={isProcessing}
            onClick={() => fileInputRef.current?.click()}
            className="border-[#22304A] bg-[#101725] text-[#F1F5F9] hover:border-[#4F8CFF]/60 hover:bg-[#182235]"
          >
            Browse ZIP File
          </Button>
        </div>

        {/* Selected file preview */}
        {selectedFile && (
          <div className="space-y-3 rounded-lg border border-[#22304A] bg-[#090D16] p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileArchive className="h-4 w-4 shrink-0 text-[#4F8CFF]" />
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-medium text-[#F1F5F9]">
                    {selectedFile.name}
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemoveFile}
                disabled={isProcessing}
                aria-label="Remove selected file"
                className="rounded-md p-1 text-[#94A3B8] hover:bg-[#131C2B] hover:text-[#F1F5F9] disabled:opacity-40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <Input
              id="upload-project-name"
              label="Project Name (optional)"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              disabled={isProcessing}
              placeholder="e.g. My React App"
            />
          </div>
        )}

        {/* Progress / Status feedback */}
        {stageLabel && (
          <div
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
              stage === 'completed'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-[#8B7CFF]/40 bg-[#8B7CFF]/10 text-[#F1F5F9]'
            }`}
          >
            {stage === 'completed' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#8B7CFF]" />
            )}
            <span className="font-medium">{stageLabel}</span>
          </div>
        )}

        {/* Error state */}
        {stage === 'error' && errorMessage && (
          <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <div className="flex-1 space-y-1">
              <p>{errorMessage}</p>
              {failedStep && selectedFile && (
                <button
                  type="button"
                  onClick={() => void runPipeline(failedStep)}
                  className="font-medium text-rose-200 underline hover:text-white"
                >
                  Retry {failedStep}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Primary submit button */}
        <Button
          type="button"
          variant="primary"
          size="md"
          className="w-full border-[#8B7CFF]/40 bg-[#8B7CFF] text-[#090D16] hover:bg-[#7b6bf5]"
          disabled={!selectedFile || isProcessing || stage === 'completed'}
          onClick={() => void runPipeline('upload')}
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {stageLabel}
            </>
          ) : (
            'Analyze Project'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
