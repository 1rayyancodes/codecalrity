import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-slate-300"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`h-10 w-full rounded-lg border bg-[#090d16] px-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500/70 ${
          error ? 'border-rose-500/60' : 'border-slate-700/80 hover:border-slate-600'
        } ${className}`.trim()}
        {...props}
      />
      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
