import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';

// ─── Shared dark tooltip ───────────────────────────────────────────────────────
function DarkTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-d-card border border-d-border rounded-xl p-3 shadow-card-lg text-xs">
      {label && <p className="text-d-muted mb-1">{label}</p>}
      {payload.map((e) => (
        <p key={e.name} className="font-semibold" style={{ color: e.color || e.fill }}>
          {e.name}: <span className="text-d-text">{e.value}</span>
        </p>
      ))}
    </div>
  );
}

// ─── Difficulty Donut ─────────────────────────────────────────────────────────
const DIFF_COLORS = { Easy: '#22c55e', Medium: '#f59e0b', Hard: '#ef4444' };

export function DifficultyPieChart({ easySolved, mediumSolved, hardSolved }) {
  const total = easySolved + mediumSolved + hardSolved;
  const data = [
    { name: 'Easy',   value: easySolved,   color: DIFF_COLORS.Easy   },
    { name: 'Medium', value: mediumSolved, color: DIFF_COLORS.Medium },
    { name: 'Hard',   value: hardSolved,   color: DIFF_COLORS.Hard   },
  ].filter((d) => d.value > 0);

  if (total === 0) {
    return (
      <div className="card p-5 flex items-center justify-center h-[260px]">
        <p className="text-d-faint text-sm">No solved problems yet</p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <p className="text-sm font-semibold text-d-text mb-0.5">Difficulty Distribution</p>
      <p className="text-[11px] text-d-muted mb-4">{total} total accepted</p>

      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="50%"
            innerRadius={48} outerRadius={70}
            paddingAngle={3} dataKey="value"
          >
            {data.map((e) => (
              <Cell key={e.name} fill={e.color} stroke="#1a2035" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<DarkTooltip />} />
          <Legend
            iconType="circle" iconSize={7}
            formatter={(v) => <span className="text-[11px] text-d-muted">{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-2 mt-1">
        {[
          { l: 'Easy',   v: easySolved,   pct: Math.round(easySolved   / total * 100), cls: 'text-success-500' },
          { l: 'Medium', v: mediumSolved, pct: Math.round(mediumSolved / total * 100), cls: 'text-warning-500' },
          { l: 'Hard',   v: hardSolved,   pct: Math.round(hardSolved   / total * 100), cls: 'text-danger-500'  },
        ].map((i) => (
          <div key={i.l} className="text-center bg-d-card2 rounded-lg p-2">
            <p className={`text-base font-bold ${i.cls}`}>{i.v}</p>
            <p className="text-[10px] text-d-faint">{i.pct}% {i.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Topic Horizontal Bar ─────────────────────────────────────────────────────
export function TopicBarChart({ topics }) {
  if (!topics?.length) {
    return (
      <div className="card p-5 flex items-center justify-center h-[260px]">
        <p className="text-d-faint text-sm">No topic data</p>
      </div>
    );
  }

  const data = topics.slice(0, 8).map((t) => ({
    name: t.tagName.length > 18 ? t.tagName.slice(0, 16) + '…' : t.tagName,
    solved: t.problemsSolved,
  }));

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-0.5">
        <p className="text-sm font-semibold text-d-text">Topic Breakdown</p>
        <span className="text-[11px] text-primary-400 cursor-default">Top {data.length}</span>
      </div>
      <p className="text-[11px] text-d-muted mb-4">Problems solved per topic</p>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tick={{ fill: '#8892a4', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis
            type="category" dataKey="name"
            tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false}
            width={110}
          />
          <Tooltip content={<DarkTooltip />} cursor={{ fill: '#202840' }} />
          <Bar dataKey="solved" name="Solved" fill="#6366f1" radius={[0, 4, 4, 0]} maxBarSize={14} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Topic Radar ──────────────────────────────────────────────────────────────
const RADAR_TOPICS = ['Arrays', 'Dynamic Programming', 'Trees', 'Graphs', 'String', 'Greedy', 'Math'];

export function TopicRadarChart({ topics }) {
  const topicMap = {};
  (topics || []).forEach((t) => { topicMap[t.tagName] = t.problemsSolved; });

  const max = Math.max(...Object.values(topicMap), 1);

  const data = RADAR_TOPICS.map((name) => {
    const key = Object.keys(topicMap).find((k) =>
      k.toLowerCase().includes(name.toLowerCase().split(' ')[0])
    );
    const raw = key ? topicMap[key] : 0;
    return { topic: name.replace('Dynamic Programming', 'DP'), value: Math.round((raw / max) * 100), raw };
  });

  const shortLabels = data.map((d) => d.topic);

  return (
    <div className="card p-5">
      <p className="text-sm font-semibold text-d-text mb-0.5">Topic Coverage Radar</p>
      <p className="text-[11px] text-d-muted mb-3">Your DSA topic coverage</p>

      <ResponsiveContainer width="100%" height={200}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius={75}>
          <PolarGrid stroke="#2a3548" />
          <PolarAngleAxis
            dataKey="topic"
            tick={{ fill: '#8892a4', fontSize: 10 }}
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="You"
            dataKey="value"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.25}
            strokeWidth={2}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0]?.payload;
              return (
                <div className="bg-d-card border border-d-border rounded-lg p-2.5 text-xs shadow-card-lg">
                  <p className="text-d-text font-semibold">{d?.topic}</p>
                  <p className="text-d-muted">{d?.raw} solved ({d?.value}%)</p>
                </div>
              );
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
