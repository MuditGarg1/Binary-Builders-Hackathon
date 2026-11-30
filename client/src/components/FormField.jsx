import { AlertCircle } from 'lucide-react';

export default function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className = '',
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="text-sm font-semibold text-slate-800"
      >
        {label}
        {required && (
          <span className="ml-1 text-rose-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {typeof children === 'function' ? children({ id, describedBy, hasError: Boolean(error) }) : children}

      {hint && (
        <p id={hintId} className="hc-muted text-xs leading-relaxed text-slate-500">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/* eslint-disable-next-line react-refresh/only-export-components */
export function getInputClassName(hasError, extra = '') {
  return `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:bg-slate-100 ${
    hasError
      ? 'border-rose-500 ring-1 ring-rose-500/20'
      : 'border-slate-300 hover:border-slate-400'
  } ${extra}`;
}
