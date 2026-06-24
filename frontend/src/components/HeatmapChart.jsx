/** HeatmapChart — only shows when real data is available. Never fabricates activity. */
export default function HeatmapChart({ topics = [] }) {
  // LeetCode's public GraphQL API does NOT expose daily submission history.
  // We do NOT generate fake data — that would be misleading.
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 mb-4">
        <p className="text-sm font-semibold text-surface-800">Activity Heatmap</p>
      </div>
      <div className="flex flex-col items-center justify-center py-10 gap-3 text-center">
        <div className="w-12 h-12 rounded-xl bg-surface-100 flex items-center justify-center">
          <svg className="w-6 h-6 text-surface-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-surface-800">Daily submission history is unavailable</p>
          <p className="text-xs text-surface-300 mt-1 max-w-sm">
            LeetCode's public API does not expose per-day submission data.
            View your full activity on your{' '}
            <a
              href="https://leetcode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-600 underline underline-offset-2"
            >
              LeetCode profile
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
