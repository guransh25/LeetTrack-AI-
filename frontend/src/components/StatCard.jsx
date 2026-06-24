export default function StatCard({ label, value, sub, icon, colorClass = 'bg-primary-500/20 text-primary-400', delay = 0 }) {
  return (
    <div
      className="card p-4 flex items-start justify-between gap-3 animate-slide-up hover:bg-d-card2 transition-colors"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="min-w-0">
        <p className="text-[11px] text-d-muted mb-1.5">{label}</p>
        <p className="text-2xl font-bold text-d-text leading-none">{value ?? '—'}</p>
        {sub && <p className="text-[11px] text-d-faint mt-1.5">{sub}</p>}
      </div>
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
        {icon}
      </div>
    </div>
  );
}
