export function getInputClassName(hasError, extra = '') {
  return `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:bg-slate-100 ${
    hasError
      ? 'border-rose-500 ring-1 ring-rose-500/20'
      : 'border-slate-300 hover:border-slate-400'
  } ${extra}`;
}
