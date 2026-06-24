export default function AIInsights({ analysis }) {
  if (!analysis) return null;
  const { interviewReadiness, strongestTopics = [], weakestTopics = [], improvementSuggestions = [], keyInsight } = analysis;
  const score = interviewReadiness?.score ?? 0;
  const level = interviewReadiness?.level ?? 'Beginner';

  const scoreColor =
    score >= 75 ? '#22c55e' :
    score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="space-y-4 animate-fade-in">

      {/* Score card */}
      <div className="card p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="section-label mb-2">Interview Readiness</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-5xl font-black" style={{ color: scoreColor }}>{score}</span>
              <span className="text-xl text-d-faint">/100</span>
            </div>
          </div>
          <span className="badge-indigo">{level}</span>
        </div>
        <div className="h-2 bg-d-card2 rounded-full overflow-hidden mb-4">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${score}%`, backgroundColor: scoreColor }} />
        </div>
        <p className="text-sm text-d-muted leading-relaxed">{interviewReadiness?.summary}</p>
      </div>

      {/* Key insight */}
      {keyInsight && (
        <div className="card p-4 bg-primary-500/10 border-primary-500/30">
          <div className="flex gap-3">
            <span className="text-lg flex-shrink-0">💡</span>
            <p className="text-sm text-primary-300 leading-relaxed italic">"{keyInsight}"</p>
          </div>
        </div>
      )}

      {/* Strengths + Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-success-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Strongest Areas</span>
          </div>
          <div className="space-y-3">
            {strongestTopics.slice(0, 4).map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded bg-success-500/20 text-success-400 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <p className="text-sm font-medium text-d-text">{item.topic}</p>
                  <p className="text-[11px] text-d-muted mt-0.5">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-warning-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-warning-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-d-text">Focus Areas</span>
          </div>
          <div className="space-y-3">
            {weakestTopics.slice(0, 4).map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded bg-warning-500/20 text-warning-400 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                <div>
                  <p className="text-sm font-medium text-d-text">{item.topic}</p>
                  <p className="text-[11px] text-d-muted mt-0.5">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-primary-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-d-text">Improvement Roadmap</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {improvementSuggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-d-card2">
              <span className="w-5 h-5 rounded bg-primary-500/20 text-primary-400 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
              <p className="text-[12px] text-d-muted leading-relaxed">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
