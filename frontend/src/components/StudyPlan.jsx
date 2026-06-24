const DIFF_BADGE = { Easy: 'badge-green', Medium: 'badge-amber', Hard: 'badge-red' };
const DAY_COLORS = ['#6366f1','#8b5cf6','#22c55e','#f59e0b','#ef4444','#06b6d4','#ec4899'];

export default function StudyPlan({ roadmap }) {
  if (!roadmap?.length) return null;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="card p-4 bg-primary-500/10 border-primary-500/30">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-[12px] text-primary-300">
            This 7-day plan is personalized to your skill level. LeetCode links open the actual problems.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {roadmap.map((day, i) => (
          <div
            key={day.day}
            className="card p-4 flex flex-col gap-3 animate-slide-up hover:bg-d-card2 transition-colors"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black text-white"
                     style={{ backgroundColor: DAY_COLORS[i % DAY_COLORS.length] }}>
                  {day.day}
                </div>
                <span className="section-label">Day {day.day}</span>
              </div>
              <span className="text-[10px] text-d-faint flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {day.estimatedTime}
              </span>
            </div>

            <div>
              <h3 className="text-[14px] font-bold text-d-text">{day.topic}</h3>
              <p className="text-[11px] text-d-muted mt-0.5 leading-relaxed">{day.focus}</p>
            </div>

            {day.problems?.length > 0 && (
              <div className="space-y-1.5">
                <p className="section-label">Problems</p>
                {day.problems.map((p, j) => (
                  <a key={j} href={p.url} target="_blank" rel="noopener noreferrer"
                     className="flex items-center justify-between p-2 rounded-lg bg-d-card2 hover:bg-d-hover transition-colors group">
                    <span className="text-[12px] text-d-muted group-hover:text-primary-400 truncate mr-2 transition-colors">{p.title}</span>
                    <span className={`${DIFF_BADGE[p.difficulty] || 'badge-neutral'} flex-shrink-0`}>{p.difficulty}</span>
                  </a>
                ))}
              </div>
            )}

            {day.tip && (
              <div className="mt-auto pt-2 border-t border-d-border">
                <p className="text-[11px] text-d-faint flex items-start gap-1.5">
                  <span className="text-warning-400 flex-shrink-0">💡</span>
                  {day.tip}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
