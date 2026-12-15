import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'neutral'
  | 'violet'
  | 'cyan'
  | 'success'
  | 'warning'
  | 'danger';

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'border-slate-700/80 bg-slate-800/80 text-slate-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  danger: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-400',
  violet: 'bg-violet-400',
  cyan: 'bg-cyan-400',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  danger: 'bg-rose-400',
};

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({
  variant = 'neutral',
  dot = false,
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium ${BADGE_CLASSES[variant]} ${className}`.trim()}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${DOT_CLASSES[variant]}`}
        />
      )}
      {children}
    </span>
  );
}
