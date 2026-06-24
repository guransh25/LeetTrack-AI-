import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { profileAPI, analyzeAPI, roadmapAPI, resumeAPI, weaknessAPI } from '../lib/api';

import Sidebar   from '../components/Sidebar';
import StatCard  from '../components/StatCard';
import { DifficultyPieChart, TopicBarChart, TopicRadarChart } from '../components/Charts';

// ─── SVG Icon helper ──────────────────────────────────────────────────────────
function Ico({ d, className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

// ─── Skeleton row ─────────────────────────────────────────────────────────────
function Sk({ h = 'h-4', w = 'w-full', className = '' }) {
  return <div className={`skeleton ${h} ${w} ${className}`} />;
}

// ─── AI state initializer ─────────────────────────────────────────────────────
const initAI = () => ({ data: null, loading: false, error: '' });

// ─── Top bar ──────────────────────────────────────────────────────────────────
function TopBar({ profile, lastSynced, onRefresh, onAnalyze, analyzing, activeSection }) {
  const SECTION_LABELS = {
    overview: null, analytics: 'Analytics', insights: 'AI Insights',
    weakness: 'Weakness Analyzer', roadmap: 'Study Plan', resume: 'Resume Generator',
  };

  const relTime = lastSynced
    ? (() => {
        const m = Math.floor((Date.now() - lastSynced) / 60000);
        return m < 1 ? 'just now' : `${m} min${m > 1 ? 's' : ''} ago`;
      })()
    : null;

  return (
    <div className="h-[54px] bg-d-sidebar border-b border-d-border flex items-center gap-3 px-5 flex-shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="text-sm font-semibold text-d-text truncate">@{profile?.username}</span>
        {SECTION_LABELS[activeSection] && (
          <>
            <span className="text-d-faint">/</span>
            <span className="text-sm text-d-muted">{SECTION_LABELS[activeSection]}</span>
          </>
        )}
        {activeSection === 'overview' && (
          <div className="flex items-center gap-2 ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse-soft" />
            <span className="text-[11px] text-success-500 font-medium">Live</span>
            {relTime && (
              <span className="text-[11px] text-d-faint">· Last synced {relTime}</span>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={onRefresh}
          className="btn-secondary btn-sm gap-1.5"
          title="Refresh profile data"
        >
          <Ico d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" className="w-3.5 h-3.5" />
          Refresh Data
        </button>
        <button
          onClick={onAnalyze}
          disabled={analyzing}
          className="btn-primary btn-sm gap-1.5"
          id="analyze-with-ai-btn"
        >
          {analyzing ? (
            <svg className="w-3.5 h-3.5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L9.09 8.26 2 9.27l5 4.87-1.18 6.88L12 17.77l6.18 3.25L17 14.14l5-4.87-7.09-1.01L12 2z" />
            </svg>
          )}
          {analyzing ? 'Analyzing…' : 'Analyze with AI'}
        </button>
        <a
          href={`https://leetcode.com/${profile?.username}`}
          target="_blank" rel="noopener noreferrer"
          className="btn-secondary btn-sm gap-1.5 hidden sm:flex"
        >
          <Ico d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" className="w-3.5 h-3.5" />
          LeetCode
        </a>
      </div>
    </div>
  );
}

// ─── Profile Highlights (replaces empty Recent Activity) ────────────────────────
function ProfileHighlights({ profile }) {
  const total    = profile.totalSolved || 0;
  const easy     = profile.easySolved  || 0;
  const medium   = profile.mediumSolved|| 0;
  const hard     = profile.hardSolved  || 0;
  const topics   = profile.topics      || [];
  const ranking  = profile.ranking;
  const topTopic = topics[0];

  // Acceptance-style breakdown bars
  const bars = [
    { label: 'Easy',   val: easy,   max: total || 1, color: 'bg-success-500' },
    { label: 'Medium', val: medium, max: total || 1, color: 'bg-warning-500' },
    { label: 'Hard',   val: hard,   max: total || 1, color: 'bg-danger-500'  },
  ];

  // Top 4 practiced topics
  const topTopics = topics.slice(0, 4);
  const maxSolved = topTopics[0]?.problemsSolved || 1;

  return (
    <div className="card p-5 flex flex-col h-full gap-5">
      <div>
        <p className="text-sm font-semibold text-d-text mb-0.5">Profile Highlights</p>
        <p className="text-[11px] text-d-muted">Your LeetCode at a glance</p>
      </div>

      {/* Rank + Top topic */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-d-card2 rounded-xl p-3 text-center">
          <p className="text-[10px] text-d-faint mb-1">Global Rank</p>
          <p className="text-base font-black text-primary-400">
            {ranking ? `#${ranking.toLocaleString()}` : '—'}
          </p>
        </div>
        <div className="bg-d-card2 rounded-xl p-3 text-center">
          <p className="text-[10px] text-d-faint mb-1">Top Topic</p>
          <p className="text-[12px] font-bold text-d-text truncate">
            {topTopic?.tagName || '—'}
          </p>
        </div>
      </div>

      {/* Difficulty breakdown */}
      <div className="space-y-2.5">
        <p className="section-label">Difficulty Split</p>
        {bars.map((b) => (
          <div key={b.label} className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="text-d-muted">{b.label}</span>
              <span className="text-d-faint font-mono">{b.val}</span>
            </div>
            <div className="h-1.5 bg-d-card2 rounded-full overflow-hidden">
              <div
                className={`h-full ${b.color} rounded-full transition-all duration-700`}
                style={{ width: `${Math.round((b.val / b.max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Top topics */}
      {topTopics.length > 0 && (
        <div className="space-y-2">
          <p className="section-label">Top Practiced</p>
          {topTopics.map((t, i) => (
            <div key={t.tagSlug} className="flex items-center gap-2">
              <span className="text-[10px] text-d-faint w-4">{i + 1}</span>
              <div className="flex-1 h-1 bg-d-card2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-500/70 rounded-full"
                  style={{ width: `${Math.round((t.problemsSolved / maxSolved) * 100)}%` }}
                />
              </div>
              <span className="text-[11px] text-d-muted truncate max-w-[80px]">{t.tagName}</span>
              <span className="text-[10px] font-mono text-d-faint">{t.problemsSolved}</span>
            </div>
          ))}
        </div>
      )}

      <a
        href={`https://leetcode.com/${profile.username}`}
        target="_blank" rel="noopener noreferrer"
        className="mt-auto flex items-center gap-1.5 text-[11px] text-primary-400 hover:text-primary-300 transition-colors"
      >
        <Ico d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" className="w-3 h-3" />
        View full profile on LeetCode
      </a>
    </div>
  );
}


// ─── AI Weakness compact panel (right sidebar of overview) ────────────────────
function AIPanel({ weakness, roadmap, onAnalyze, analyzing }) {
  const w = weakness;
  const r = roadmap;
  const noData = !w.data && !w.loading && !w.error;

  const score = w.data?.interviewReadiness?.score ?? 0;
  const scoreColor =
    score >= 75 ? '#22c55e' :
    score >= 50 ? '#f59e0b' : '#ef4444';

  const DAY_COLORS = ['#6366f1','#8b5cf6','#22c55e','#f59e0b','#ef4444','#06b6d4','#ec4899'];

  return (
    <div className="card flex flex-col gap-0 overflow-hidden h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-d-border">
        <p className="text-sm font-semibold text-d-text">AI Weakness Analyzer</p>
        {w.data && (
          <button
            onClick={onAnalyze}
            disabled={analyzing}
            className="btn-secondary btn-sm text-[11px]"
          >
            New Analysis
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {/* No analysis yet */}
        {noData && (
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L9.09 8.26 2 9.27l5 4.87-1.18 6.88L12 17.77l6.18 3.25L17 14.14l5-4.87-7.09-1.01L12 2z" />
              </svg>
            </div>
            <div>
              <p className="text-[13px] font-medium text-d-text">Run AI Analysis</p>
              <p className="text-[11px] text-d-muted mt-1 max-w-[160px]">
                Click "Analyze with AI" to generate your personalized insights.
              </p>
            </div>
            <button onClick={onAnalyze} disabled={analyzing} className="btn-primary btn-sm">
              Analyze with AI ✨
            </button>
          </div>
        )}

        {/* Loading */}
        {w.loading && (
          <div className="space-y-3">
            <Sk h="h-3" w="w-24" />
            <div className="flex gap-2"><Sk h="h-6" w="w-20" /><Sk h="h-6" w="w-16" /></div>
            <Sk h="h-3" w="w-20" />
            <div className="flex gap-2"><Sk h="h-6" w="w-16" /><Sk h="h-6" w="w-14" /><Sk h="h-6" w="w-18" /></div>
            <Sk h="h-20" />
            <Sk h="h-12" />
          </div>
        )}

        {/* Error */}
        {w.error && !w.loading && (
          <div className="bg-danger-500/10 border border-danger-500/30 rounded-xl p-4 space-y-2">
            <div className="flex gap-2 items-start">
              <Ico d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-4 h-4 text-danger-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[12px] font-medium text-danger-400">Something went wrong</p>
                <p className="text-[11px] text-danger-500/80 mt-0.5">{w.error}</p>
              </div>
            </div>
            <button
              onClick={onAnalyze}
              className="text-[11px] font-medium text-danger-400 hover:text-danger-300 underline underline-offset-2 transition-colors"
            >
              Try again →
            </button>
          </div>
        )}

        {/* Data */}
        {w.data && !w.loading && (
          <>
            {/* Weak Areas */}
            {w.data.weakAreas?.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-4 h-4 rounded bg-danger-500/20 flex items-center justify-center">
                    <Ico d="M6 18L18 6M6 6l12 12" className="w-2.5 h-2.5 text-danger-400" />
                  </div>
                  <span className="text-[11px] font-semibold text-d-muted">Weak Areas</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {w.data.weakAreas.slice(0, 5).map((a, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-danger-500/15 text-danger-400 text-[11px] font-medium border border-danger-500/20">
                      {a.topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Strong Areas */}
            {w.data.strongAreas?.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-4 h-4 rounded bg-success-500/20 flex items-center justify-center">
                    <Ico d="M5 13l4 4L19 7" className="w-2.5 h-2.5 text-success-500" />
                  </div>
                  <span className="text-[11px] font-semibold text-d-muted">Strong Areas</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {w.data.strongAreas.slice(0, 5).map((a, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-success-500/15 text-success-400 text-[11px] font-medium border border-success-500/20">
                      {a.topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Readiness Score */}
            <div className="bg-d-card2 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-3">
                <div className="w-4 h-4 rounded bg-primary-500/20 flex items-center justify-center">
                  <Ico d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" className="w-2.5 h-2.5 text-primary-400" />
                </div>
                <span className="text-[11px] font-semibold text-d-muted">Interview Readiness Score</span>
              </div>
              <div className="flex items-center gap-4">
                {/* SVG gauge */}
                <div className="w-16 h-16 flex-shrink-0 relative">
                  <svg viewBox="0 0 64 64" className="-rotate-90 w-16 h-16">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#2a3548" strokeWidth="6" />
                    <circle
                      cx="32" cy="32" r="26" fill="none"
                      stroke={scoreColor}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${(score / 100) * 163.4} 163.4`}
                      className="transition-all duration-700"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-base font-black text-d-text">{score}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-d-text">
                    {score >= 75 ? 'Great Progress! 🎉' : score >= 50 ? 'Good Progress! 💪' : 'Keep Going! 🚀'}
                  </p>
                  <p className="text-[11px] text-d-muted mt-0.5 leading-relaxed">
                    {w.data.interviewReadiness?.assessment}
                  </p>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            {w.data.focusPlan?.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-4 h-4 rounded bg-warning-500/20 flex items-center justify-center">
                    <Ico d="M13 10V3L4 14h7v7l9-11h-7z" className="w-2.5 h-2.5 text-warning-400" />
                  </div>
                  <span className="text-[11px] font-semibold text-d-muted">Recommendations</span>
                </div>
                <ul className="space-y-1.5">
                  {w.data.focusPlan.slice(0, 4).map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-d-muted">
                      <span className="text-d-faint mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {/* ─── Compact Study Plan ──────────────────────── */}
        <div className="border-t border-d-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[12px] font-semibold text-d-text">AI Study Plan (7 Days)</p>
            {r.data && (
              <button onClick={onAnalyze} disabled={analyzing} className="text-[10px] text-primary-400 hover:text-primary-300">
                Regenerate
              </button>
            )}
          </div>

          {!r.data && !r.loading && (
            <p className="text-[11px] text-d-faint">Run analysis to generate your study plan.</p>
          )}
          {r.loading && (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => <Sk key={i} h="h-3" />)}
            </div>
          )}
          {r.data && (
            <div className="grid grid-cols-1 gap-1.5">
              {r.data.slice(0, 7).map((day, i) => (
                <div key={day.day} className="flex items-center gap-2.5 animate-slide-up" style={{ animationDelay: `${i * 40}ms` }}>
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: DAY_COLORS[i % DAY_COLORS.length] }}
                  />
                  <span className="text-[10px] text-d-faint w-10 flex-shrink-0">Day {day.day}</span>
                  <span className="text-[11px] text-d-muted truncate">{day.topic}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

}

// ─── Resume compact panel ─────────────────────────────────────────────────────
function ResumePanel({ resume, onAnalyze, analyzing }) {
  const [copied, setCopied] = useState(false);
  const bullet = resume.data?.[0] ?? null;

  const copy = async () => {
    if (!bullet) return;
    await navigator.clipboard.writeText(bullet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-warning-500/20 flex items-center justify-center flex-shrink-0">
          <Ico d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" className="w-3.5 h-3.5 text-warning-400" />
        </div>
        <p className="text-sm font-semibold text-d-text">AI-Generated Resume Bullet</p>
      </div>

      {!resume.data && !resume.loading && (
        <p className="text-[12px] text-d-faint">Run AI analysis to generate your resume bullets.</p>
      )}
      {resume.loading && (
        <div className="space-y-2">
          <Sk h="h-3" /><Sk h="h-3" w="w-4/5" /><Sk h="h-3" w="w-3/5" />
        </div>
      )}
      {resume.error && !resume.loading && (
        <p className="text-[12px] text-danger-400">{resume.error}</p>
      )}
      {bullet && !resume.loading && (
        <div className="flex items-start justify-between gap-4">
          <p className="text-[12px] text-d-muted leading-relaxed font-mono flex-1">{bullet}</p>
          <div className="flex gap-2 flex-shrink-0">
            <button onClick={copy} className="btn-secondary btn-sm gap-1">
              {copied ? (
                <Ico d="M5 13l4 4L19 7" className="w-3.5 h-3.5 text-success-400" />
              ) : (
                <Ico d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" className="w-3.5 h-3.5" />
              )}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button onClick={onAnalyze} disabled={analyzing} className="btn-secondary btn-sm gap-1">
              <Ico d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" className="w-3.5 h-3.5" />
              Regenerate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Full-section views (when navigating via sidebar) ─────────────────────────
import AIInsights       from '../components/AIInsights';
import WeaknessAnalyzer from '../components/WeaknessAnalyzer';
import StudyPlan        from '../components/StudyPlan';
import ResumeBullets    from '../components/ResumeBullets';
import ErrorBanner, { LoadingState } from '../components/ErrorBanner';
import { SkeletonCard } from '../components/SkeletonCard';

function SectionView({ state, Component, analyzeLabel, onAnalyze, analyzing, dataProps = {} }) {
  if (state.loading) return <LoadingState message={analyzeLabel} />;
  if (state.error)   return (
    <ErrorBanner
      message={state.error}
      onRetry={onAnalyze}
    />
  );
  if (!state.data)   return (
    <div className="card p-10 text-center flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
        <svg className="w-6 h-6 text-primary-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L9.09 8.26 2 9.27l5 4.87-1.18 6.88L12 17.77l6.18 3.25L17 14.14l5-4.87-7.09-1.01L12 2z" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold text-d-text">No analysis yet</p>
        <p className="text-[12px] text-d-muted mt-1">Click the button below to generate AI insights.</p>
      </div>
      <button onClick={onAnalyze} disabled={analyzing} className="btn-primary">
        {analyzing ? 'Analyzing…' : 'Analyze with AI ✨'}
      </button>
    </div>
  );

  return <Component {...dataProps} analysis={state.data} data={state.data} />;
}

// ─── Analytics full section ───────────────────────────────────────────────────
function AnalyticsSection({ profile }) {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DifficultyPieChart easySolved={profile.easySolved} mediumSolved={profile.mediumSolved} hardSolved={profile.hardSolved} />
        <TopicBarChart topics={profile.topics} />
      </div>
      <TopicRadarChart topics={profile.topics} />
      {profile.topics?.length > 0 && (
        <div className="card p-5">
          <p className="text-sm font-semibold text-d-text mb-1">All Topics</p>
          <p className="text-[11px] text-d-muted mb-5">{profile.topics.length} topics practiced</p>
          <div className="space-y-2.5">
            {profile.topics.map((t, i) => {
              const max = profile.topics[0]?.problemsSolved || 1;
              const pct = Math.round((t.problemsSolved / max) * 100);
              return (
                <div key={t.tagSlug} className="flex items-center gap-3 animate-slide-up" style={{ animationDelay: `${i * 15}ms` }}>
                  <span className="text-[11px] text-d-faint w-5 text-right flex-shrink-0">{i + 1}</span>
                  <span className="text-[12px] text-d-text w-36 truncate flex-shrink-0">{t.tagName}</span>
                  <div className="flex-1 h-1.5 bg-d-card2 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-[11px] font-mono text-d-faint w-6 text-right flex-shrink-0">{t.problemsSolved}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { username } = useParams();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Profile state
  const [profile,         setProfile]         = useState(null);
  const [profileLoading,  setProfileLoading]  = useState(true);
  const [profileError,    setProfileError]    = useState('');
  const [lastSynced,      setLastSynced]      = useState(null);

  // AI states
  const [insights, setInsights] = useState(initAI);
  const [weakness, setWeakness] = useState(initAI);
  const [roadmap,  setRoadmap]  = useState(initAI);
  const [resume,   setResume]   = useState(initAI);
  const [analyzing, setAnalyzing] = useState(false);

  // ── Fetch profile ────────────────────────────────────────────────────
  const fetchProfile = useCallback(async () => {
    setProfileLoading(true);
    setProfileError('');
    try {
      const res = await profileAPI.fetch(username);
      setProfile(res.data);
      setLastSynced(Date.now());
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setProfileLoading(false);
    }
  }, [username]);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  // ── Run a single AI endpoint ─────────────────────────────────────────
  const runOne = useCallback(async (setter, fetcher, p) => {
    setter({ data: null, loading: true, error: '' });
    try {
      const res = await fetcher(p);
      setter({ data: res.data, loading: false, error: '' });
    } catch (err) {
      setter({ data: null, loading: false, error: err.message });
    }
  }, []);

  // ── Run ALL AI endpoints in parallel ─────────────────────────────────
  const runAnalysis = useCallback(async (p = profile) => {
    if (!p) return;
    setAnalyzing(true);
    await Promise.all([
      runOne(setInsights, analyzeAPI.run,        p),
      runOne(setWeakness, weaknessAPI.analyze,   p),
      runOne(setRoadmap,  roadmapAPI.generate,   p),
      runOne(setResume,   resumeAPI.generate,    p),
    ]);
    setAnalyzing(false);
  }, [profile, runOne]);

  // ── Run single section on demand ──────────────────────────────────────
  const runSection = useCallback(async (section) => {
    if (!profile) return;
    const map = {
      insights: [setInsights, analyzeAPI.run],
      weakness: [setWeakness, weaknessAPI.analyze],
      roadmap:  [setRoadmap,  roadmapAPI.generate],
      resume:   [setResume,   resumeAPI.generate],
    };
    const [setter, fetcher] = map[section] || [];
    if (setter) await runOne(setter, fetcher, profile);
  }, [profile, runOne]);

  // ── Loading screen ────────────────────────────────────────────────────
  if (profileLoading) {
    return (
      <div className="flex h-screen bg-d-bg overflow-hidden">
        <div className="w-[200px] bg-d-sidebar border-r border-d-border flex-shrink-0" />
        <div className="flex-1 p-6 space-y-5">
          <Sk h="h-8" w="w-48" />
          <div className="grid grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => <Sk key={i} h="h-24" />)}
          </div>
          <div className="grid grid-cols-3 gap-5">
            <Sk h="h-64" /><Sk h="h-64" /><Sk h="h-64" />
          </div>
        </div>
      </div>
    );
  }

  // ── Error screen ──────────────────────────────────────────────────────
  if (profileError) {
    return (
      <div className="min-h-screen bg-d-bg flex items-center justify-center p-6">
        <div className="card p-8 text-center max-w-md w-full space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-danger-500/20 flex items-center justify-center mx-auto">
            <Ico d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-7 h-7 text-danger-500" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-d-text">Profile Not Found</h2>
            <p className="text-[12px] text-d-muted mt-1 leading-relaxed">{profileError}</p>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/')} className="btn-primary">Try another username</button>
            <button onClick={fetchProfile} className="btn-secondary">Retry</button>
          </div>
        </div>
      </div>
    );
  }

  // ── Overview section renderer ─────────────────────────────────────────
  const renderOverview = () => (
    <div className="space-y-4 animate-fade-in">

      {/* ── Stats row ─────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <StatCard
          label="Total Solved" value={profile.totalSolved} sub="All Problems"
          colorClass="bg-primary-500/20 text-primary-400" delay={0}
          icon={<Ico d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" className="w-4 h-4" />}
        />
        <StatCard
          label="Easy" value={profile.easySolved}
          sub={`${profile.totalSolved ? Math.round(profile.easySolved / profile.totalSolved * 100) : 0}% of total`}
          colorClass="bg-success-500/20 text-success-500" delay={60}
          icon={<Ico d="M13 10V3L4 14h7v7l9-11h-7z" className="w-4 h-4" />}
        />
        <StatCard
          label="Medium" value={profile.mediumSolved}
          sub={`${profile.totalSolved ? Math.round(profile.mediumSolved / profile.totalSolved * 100) : 0}% of total`}
          colorClass="bg-warning-500/20 text-warning-500" delay={120}
          icon={<Ico d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" className="w-4 h-4" />}
        />
        <StatCard
          label="Hard" value={profile.hardSolved}
          sub={`${profile.totalSolved ? Math.round(profile.hardSolved / profile.totalSolved * 100) : 0}% of total`}
          colorClass="bg-danger-500/20 text-danger-500" delay={180}
          icon={<Ico d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" className="w-4 h-4" />}
        />
        <StatCard
          label="Contest Rating"
          value={profile.contestRating ? profile.contestRating.toLocaleString() : '—'}
          sub={profile.topPercentage ? `Top ${profile.topPercentage.toFixed(2)}%` : `${profile.contestsAttended ?? 0} contests`}
          colorClass="bg-yellow-500/20 text-yellow-400" delay={240}
          icon={<Ico d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" className="w-4 h-4" />}
        />
      </div>

      {/* ── Main grid: Charts (2/3) + AI Panel (1/3) ── */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr minmax(260px, 320px)' }}>

        {/* Difficulty pie */}
        <DifficultyPieChart
          easySolved={profile.easySolved}
          mediumSolved={profile.mediumSolved}
          hardSolved={profile.hardSolved}
        />

        {/* Topic breakdown */}
        <TopicBarChart topics={profile.topics} />

        {/* AI Panel — spans 2 chart rows */}
        <div
          className="row-span-2 flex flex-col"
          style={{ gridColumn: '3', gridRow: '1 / 3' }}
        >
          <AIPanel
            weakness={weakness}
            roadmap={roadmap}
            onAnalyze={() => runAnalysis()}
            analyzing={analyzing}
          />
        </div>

        {/* Radar */}
        <TopicRadarChart topics={profile.topics} />

        {/* Profile Highlights */}
        <ProfileHighlights profile={profile} />
      </div>

      {/* ── Resume Bullet ──────────────────────────────── */}
      <ResumePanel
        resume={resume}
        onAnalyze={() => runAnalysis()}
        analyzing={analyzing}
      />
    </div>
  );

  // ── Section router ────────────────────────────────────────────────────
  const renderSection = () => {
    if (activeSection === 'overview')  return renderOverview();
    if (activeSection === 'analytics') return <AnalyticsSection profile={profile} />;
    if (activeSection === 'insights')  return (
      <SectionView
        state={insights}
        Component={AIInsights}
        analyzeLabel="Groq AI is analyzing your profile…"
        onAnalyze={() => runSection('insights')}
        analyzing={analyzing}
      />
    );
    if (activeSection === 'weakness')  return (
      <SectionView
        state={weakness}
        Component={WeaknessAnalyzer}
        analyzeLabel="Running weakness analysis…"
        onAnalyze={() => runSection('weakness')}
        analyzing={analyzing}
      />
    );
    if (activeSection === 'roadmap')   return (
      <SectionView
        state={roadmap}
        Component={StudyPlan}
        dataProps={{ roadmap: roadmap.data }}
        analyzeLabel="Generating your 7-day study plan…"
        onAnalyze={() => runSection('roadmap')}
        analyzing={analyzing}
      />
    );
    if (activeSection === 'resume')    return (
      <SectionView
        state={resume}
        Component={ResumeBullets}
        dataProps={{ bullets: resume.data }}
        analyzeLabel="Writing your resume bullets…"
        onAnalyze={() => runSection('resume')}
        analyzing={analyzing}
      />
    );
    return null;
  };

  // ── Main layout ───────────────────────────────────────────────────────
  return (
    <div className="flex h-screen bg-d-bg overflow-hidden">

      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div className={`fixed md:relative z-50 md:z-auto h-full transition-transform duration-300 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <Sidebar
          activeSection={activeSection}
          onSectionChange={(s) => { setActiveSection(s); setMobileSidebarOpen(false); }}
          username={profile?.username}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          profile={profile}
          lastSynced={lastSynced}
          activeSection={activeSection}
          onRefresh={fetchProfile}
          onAnalyze={() => runAnalysis()}
          analyzing={analyzing}
        />
        {/* Subtle dashboard background — dot grid + glow orbs */}
        <div className="flex-1 overflow-y-auto p-4 relative">
          <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
            <div className="dot-grid absolute inset-0 opacity-20" />
            <div className="glow-orb w-[500px] h-[500px] bg-primary-500/8 -top-32 -right-32" />
            <div className="glow-orb w-[400px] h-[400px] bg-purple-500/6 bottom-0 -left-32" />
          </div>
          <div className="max-w-[1400px] mx-auto pb-10 relative z-10">
            {renderSection()}
          </div>
        </div>
      </div>
    </div>
  );
}
