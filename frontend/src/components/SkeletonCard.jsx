export function SkeletonCard({ className = '' }) {
  return (
    <div className={`card p-4 ${className}`}>
      <div className="space-y-3">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-7 w-14" />
        <div className="skeleton h-2 w-28" />
      </div>
    </div>
  );
}

export function SkeletonSection() {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="skeleton h-6 w-48 rounded-lg" />
      <div className="grid gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card p-5 space-y-3">
            <div className="skeleton h-4 w-32" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkeletonCard;
