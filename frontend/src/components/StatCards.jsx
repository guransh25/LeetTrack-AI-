const DIFFICULTY_CONFIG = {
  Easy:   { color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', ring: '#10b981' },
  Medium: { color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/20',   ring: '#f59e0b' },
  Hard:   { color: 'text-red-400',     bg: 'bg-red-400/10',     border: 'border-red-400/20',     ring: '#ef4444' },
};

export default function StatCards({ profile }) {
  const {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    contestRating,
    contestsAttended,
    ranking,
  } = profile;

  const stats = [
    {
      label: 'Total Solved',
      value: totalSolved,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      colorClass: 'text-brand-400',
      bgClass: 'bg-brand-400/10',
      sub: `${easySolved + mediumSolved + hardSolved} accepted`,
    },
    {
      label: 'Easy',
      value: easySolved,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      colorClass: DIFFICULTY_CONFIG.Easy.color,
      bgClass: DIFFICULTY_CONFIG.Easy.bg,
      sub: `${totalSolved > 0 ? Math.round((easySolved / totalSolved) * 100) : 0}% of total`,
    },
    {
      label: 'Medium',
      value: mediumSolved,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
      colorClass: DIFFICULTY_CONFIG.Medium.color,
      bgClass: DIFFICULTY_CONFIG.Medium.bg,
      sub: `${totalSolved > 0 ? Math.round((mediumSolved / totalSolved) * 100) : 0}% of total`,
    },
    {
      label: 'Hard',
      value: hardSolved,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
      ),
      colorClass: DIFFICULTY_CONFIG.Hard.color,
      bgClass: DIFFICULTY_CONFIG.Hard.bg,
      sub: `${totalSolved > 0 ? Math.round((hardSolved / totalSolved) * 100) : 0}% of total`,
    },
    {
      label: 'Contest Rating',
      value: contestRating || '—',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      colorClass: 'text-purple-400',
      bgClass: 'bg-purple-400/10',
      sub: `${contestsAttended || 0} contests`,
    },
    {
      label: 'Global Rank',
      value: ranking ? `#${ranking.toLocaleString()}` : '—',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      colorClass: 'text-sky-400',
      bgClass: 'bg-sky-400/10',
      sub: 'on LeetCode',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="stat-card animate-slide-up"
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <div className={`w-9 h-9 rounded-xl ${stat.bgClass} ${stat.colorClass} flex items-center justify-center mb-1`}>
            {stat.icon}
          </div>
          <p className="text-2xl font-bold text-white">{stat.value}</p>
          <p className="text-xs font-medium text-white/50 uppercase tracking-wider">{stat.label}</p>
          <p className="text-xs text-white/30">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}
