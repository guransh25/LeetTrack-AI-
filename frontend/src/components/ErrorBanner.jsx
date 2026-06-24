export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="card border-danger-500/30 bg-danger-500/10 p-4 flex items-start gap-3 animate-fade-in">
      <div className="w-8 h-8 rounded-lg bg-danger-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-4 h-4 text-danger-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-danger-400">Something went wrong</p>
        <p className="text-[12px] text-danger-500/80 mt-0.5 leading-relaxed">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2.5 text-[12px] font-medium text-danger-400 hover:text-danger-300 underline underline-offset-2 transition-colors"
          >
            Try again →
          </button>
        )}
      </div>
    </div>
  );
}

export function LoadingState({ message = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-10 h-10 rounded-full border-2 border-d-border border-t-primary-500 animate-spin" />
      <p className="text-sm text-d-muted animate-pulse">{message}</p>
    </div>
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="card p-10 text-center flex flex-col items-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-d-card2 flex items-center justify-center text-2xl">
        {icon || '📭'}
      </div>
      <div>
        <p className="font-semibold text-d-text">{title}</p>
        {description && <p className="text-[12px] text-d-muted mt-1 max-w-xs">{description}</p>}
      </div>
      {action}
    </div>
  );
}
