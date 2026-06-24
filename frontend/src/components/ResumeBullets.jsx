import { useState } from 'react';

export default function ResumeBullets({ bullets }) {
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const copy = async (text, idx) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(bullets.map((b) => `• ${b}`).join('\n'));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-d-text">Resume-Ready Bullets</p>
          <p className="text-[11px] text-d-muted mt-0.5">Paste directly into your resume — internship-optimized</p>
        </div>
        <button id="copy-all-btn" onClick={copyAll}
          className={`btn-secondary btn-sm gap-1.5 ${copiedAll ? '!text-success-400 !border-success-500/30' : ''}`}>
          {copiedAll ? (
            <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Copied!</>
          ) : (
            <><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>Copy All</>
          )}
        </button>
      </div>

      <div className="card p-4 bg-primary-500/10 border-primary-500/30">
        <p className="text-[12px] text-primary-300">
          💼 Add these to the <strong>Skills</strong> or <strong>Projects</strong> section. Each bullet is quantified and starts with an action verb.
        </p>
      </div>

      <div className="space-y-2.5">
        {bullets.map((bullet, i) => (
          <div key={i} id={`bullet-${i}`}
            className="card-hover p-4 flex items-start gap-3 group animate-slide-up"
            style={{ animationDelay: `${i * 40}ms` }}>
            <span className="w-5 h-5 rounded bg-primary-500/20 text-primary-400 text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
            <p className="flex-1 text-[13px] text-d-muted leading-relaxed font-mono">{bullet}</p>
            <button
              id={`copy-bullet-${i}`}
              onClick={() => copy(bullet, i)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md hover:bg-d-hover text-d-faint hover:text-d-text flex-shrink-0"
            >
              {copiedIdx === i ? (
                <svg className="w-4 h-4 text-success-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
