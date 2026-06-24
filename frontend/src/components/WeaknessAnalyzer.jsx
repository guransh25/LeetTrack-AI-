const SEVERITY_CONFIG = {
  Critical: { badge: 'badge-red',    dot: 'bg-danger-500'  },
  Moderate: { badge: 'badge-amber',  dot: 'bg-warning-500' },
  Minor:    { badge: 'badge-neutral', dot: 'bg-d-faint'    },
};

export default function WeaknessAnalyzer({ data }) {
  if (!data) return null;
  const { weakAreas = [], strongAreas = [], missingTopics = [], interviewReadiness, focusPlan = [] } = data;
  const score = interviewReadiness?.score ?? 0;

  const scoreColor = score >= 75 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';
  const scoreBarColor = score >= 75 ? 'bg-success-500' : score >= 50 ? 'bg-warning-500' : 'bg-danger-500';

  return (
    <div className="space-y-4 animate-fade-in">

      {/* Score */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="section-label mb-2">Interview Readiness Score</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-5xl font-black" style={{ color: scoreColor }}>{score}</span>
              <span className="text-xl text-d-faint">/100</span>
            </div>
          </div>
          <div className="w-16 h-16 relative">
            <svg viewBox="0 0 64 64" className="-rotate-90 w-16 h-16">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#2a3548" strokeWidth="6" />
              <circle cx="32" cy="32" r="26" fill="none" stroke={scoreColor} strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${(score / 100) * 163.4} 163.4`}
                className="transition-all duration-700" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-black text-d-text">{score}</span>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-d-card2 rounded-full overflow-hidden mb-3">
          <div className={`h-full ${scoreBarColor} rounded-full transition-all duration-700`} style={{ width: `${score}%` }} />
        </div>
        <p className="text-sm text-d-muted leading-relaxed">{interviewReadiness?.assessment}</p>
      </div>

      {/* Weak + Strong */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-danger-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-danger-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Weak Areas</span>
            {weakAreas.length > 0 && <span className="badge-red ml-auto">{weakAreas.length}</span>}
          </div>
          {weakAreas.length === 0 ? (
            <p className="text-[12px] text-d-faint text-center py-4">No weak areas found 🎉</p>
          ) : (
            <div className="space-y-2">
              {weakAreas.map((item, i) => {
                const cfg = SEVERITY_CONFIG[item.severity] || SEVERITY_CONFIG.Minor;
                return (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-d-card2">
                    <div className={`w-2 h-2 rounded-full ${cfg.dot} flex-shrink-0 mt-1.5`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] font-medium text-d-text truncate">{item.topic}</span>
                        <span className={`${cfg.badge} flex-shrink-0`}>{item.severity}</span>
                      </div>
                      <p className="text-[11px] text-d-muted mt-0.5">{item.reason}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-success-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Strong Areas</span>
            {strongAreas.length > 0 && <span className="badge-green ml-auto">{strongAreas.length}</span>}
          </div>
          {strongAreas.length === 0 ? (
            <p className="text-[12px] text-d-faint text-center py-4">Keep practicing to build strengths!</p>
          ) : (
            <div className="space-y-2">
              {strongAreas.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-d-card2">
                  <div className="w-2 h-2 rounded-full bg-success-500 flex-shrink-0 mt-1.5" />
                  <div>
                    <p className="text-[13px] font-medium text-d-text">{item.topic}</p>
                    <p className="text-[11px] text-d-muted mt-0.5">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Missing topics */}
      {missingTopics.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-warning-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-warning-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Missing Interview Topics</span>
            <span className="badge-amber ml-auto">{missingTopics.length}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingTopics.map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-warning-500/15 text-warning-400 border border-warning-500/20">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Focus plan */}
      {focusPlan.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-primary-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Your Action Plan</span>
          </div>
          <div className="space-y-2">
            {focusPlan.map((task, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-d-card2 hover:bg-d-hover transition-colors">
                <div className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-[13px] text-d-muted leading-relaxed">{task}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
