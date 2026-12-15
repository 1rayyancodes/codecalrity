import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { Button } from './Button';

export function LoadingState({
  message = 'Loading...',
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-xl border border-slate-800/90 bg-[#0f1624] p-8 text-center">
      <Loader2 className="h-6 w-6 animate-spin text-violet-400" />
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-xl border border-rose-500/30 bg-[#0f1624] p-8 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/10 text-rose-400">
        <AlertCircle className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-200">
          Something went wrong
        </p>
        <p className="max-w-md text-xs text-rose-400">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'No data available',
  description,
}: {
  title?: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-xl border border-slate-800/90 bg-[#0f1624] p-8 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400">
        <Inbox className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-200">{title}</p>
        <p className="max-w-md text-xs text-slate-400">{description}</p>
      </div>
    </div>
  );
}
