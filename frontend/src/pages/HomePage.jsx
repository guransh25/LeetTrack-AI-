import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

// ─── Scroll progress hook ──────────────────────────────────────────────────────
function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(Math.min(100, pct));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return progress;
}

// ─── Scroll reveal hook ────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}

// ─── Nav scroll-aware hook ─────────────────────────────────────────────────────
function useNavScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return scrolled;
}

// ─── Counter animation hook ────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = '', duration = 1800 }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start    = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const pct     = Math.min(elapsed / duration, 1);
          // ease-out
          const eased   = 1 - Math.pow(1 - pct, 3);
          setValue(Math.floor(eased * target));
          if (pct < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}

// ─── Feature data ──────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: '📊', title: 'Profile Analytics',
    desc: 'Instant breakdown of your total, easy, medium, and hard solved counts with visual charts and topic coverage.',
    color: '#6366f1', bg: 'rgba(99,102,241,0.08)',
  },
  {
    icon: '💡', title: 'AI Insights',
    desc: 'AI analyzes your profile and gives a 0–100 interview readiness score with detailed explanation.',
    color: '#a78bfa', bg: 'rgba(167,139,250,0.08)',
  },
  {
    icon: '🎯', title: 'Weakness Analyzer',
    desc: 'Pinpoints your DSA gaps against a FAANG interview checklist — weak areas, missing topics, severity level.',
    color: '#ef4444', bg: 'rgba(239,68,68,0.08)',
  },
  {
    icon: '📅', title: '7-Day Study Plan',
    desc: 'Personalized 7-day roadmap with specific LeetCode problem links tailored to your current skill level.',
    color: '#22c55e', bg: 'rgba(34,197,94,0.08)',
  },
  {
    icon: '📝', title: 'Resume Generator',
    desc: 'Generates 5 quantified, action-verb resume bullets ready to paste into your internship applications.',
    color: '#f59e0b', bg: 'rgba(245,158,11,0.08)',
  },
  {
    icon: '📈', title: 'Visual Charts',
    desc: 'Difficulty donut, horizontal topic breakdown, and radar chart — all from your live LeetCode data.',
    color: '#06b6d4', bg: 'rgba(6,182,212,0.08)',
  },
];

const STEPS = [
  { n: '01', title: 'Enter Username',   desc: 'Type your LeetCode username — no login required.',          icon: '🔍' },
  { n: '02', title: 'Fetch Profile',    desc: 'We pull your stats live from LeetCode\'s public API.',      icon: '⚡' },
  { n: '03', title: 'Analyze with AI', desc: 'Click one button — Groq AI runs all 4 analysis in parallel.', icon: '🤖' },
  { n: '04', title: 'Take Action',      desc: 'Follow your personalized plan and track improvement.',       icon: '🚀' },
];

const STATS = [
  { value: 2600,  suffix: '+', label: 'LeetCode Problems Covered' },
  { value: 7,     suffix: ' Days', label: 'Personalized Study Plan' },
  { value: 100,   suffix: '%', label: 'Free Forever' },
  { value: 4,     suffix: 'x', label: 'AI Features in One Click' },
];

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ onAnalyzeClick }) {
  const scrolled = useNavScrolled();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-d-sidebar/95 backdrop-blur-md border-b border-d-border shadow-card'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary-500 flex items-center justify-center shadow-glow">
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-bold text-base text-d-text">
            LeetTrack <span className="text-primary-400">AI</span>
          </span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-d-muted">
          <a href="#features"     className="hover:text-d-text transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-d-text transition-colors">How it works</a>
          <a href="#stats"        className="hover:text-d-text transition-colors">Impact</a>
        </nav>

        <button
          onClick={onAnalyzeClick}
          className="btn-primary btn-sm gap-1.5"
          id="nav-cta-btn"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L9.09 8.26 2 9.27l5 4.87-1.18 6.88L12 17.77l6.18 3.25L17 14.14l5-4.87-7.09-1.01L12 2z" />
          </svg>
          Analyze Profile
        </button>
      </div>
    </header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#080d18] border-t border-d-border/60">
      {/* Main footer grid */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-primary-500 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-bold text-base text-d-text">
                LeetTrack <span className="text-primary-400">AI</span>
              </span>
            </div>
            <p className="text-[13px] text-d-muted leading-relaxed max-w-xs mb-6">
              AI-powered coding analytics for internship seekers. Analyze your LeetCode profile, find your weak spots, and prepare smarter.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4 text-[13px] text-d-muted">
              {[
                { label: 'Twitter',  href: 'https://twitter.com',  icon: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
                { label: 'GitHub',   href: 'https://github.com',   icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-d-text transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                  </svg>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Features col */}
          <div>
            <h4 className="text-[13px] font-bold text-d-text mb-5">Explore</h4>
            <ul className="space-y-3">
              {['Overview', 'Analytics', 'AI Insights', 'Study Plan', 'Resume Generator'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-[13px] text-d-muted hover:text-d-text transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company col */}
          <div>
            <h4 className="text-[13px] font-bold text-d-text mb-5">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: 'LeetCode',     href: 'https://leetcode.com' },
                { label: 'Groq (Free AI)', href: 'https://console.groq.com' },
                { label: 'Source Code',  href: 'https://github.com' },
                { label: 'About',        href: '#' },
                { label: 'Contact',      href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-d-muted hover:text-d-text transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-d-border/40">
        <div className="max-w-6xl mx-auto px-6 h-14 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] text-d-muted flex items-center gap-1.5">
            Made with
            <svg className="w-3.5 h-3.5 text-red-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
            by the <strong className="text-d-text font-semibold">LeetTrack AI Team</strong>
          </p>
          <p className="text-[12px] text-d-faint">
            © 2026 LeetTrack AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main HomePage ─────────────────────────────────────────────────────────────
export default function HomePage() {
  const [username, setUsername] = useState('');
  const [error, setError]       = useState('');
  const navigate  = useNavigate();
  const heroRef   = useRef(null);
  const inputRef  = useRef(null);
  const progress  = useScrollProgress();

  useReveal();

  // Subtle parallax on hero background orbs
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const y = window.scrollY;
      const orbs = heroRef.current.querySelectorAll('.parallax-orb');
      orbs.forEach((orb, i) => {
        const speed = 0.12 + i * 0.06;
        orb.style.transform = `translateY(${y * speed}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const t = username.trim();
    if (!t) { setError('Please enter a LeetCode username.'); return; }
    if (!/^[a-zA-Z0-9_-]+$/.test(t)) {
      setError('Username may only contain letters, numbers, _ and -');
      return;
    }
    navigate(`/dashboard/${t}`);
  };

  const scrollToInput = () => {
    inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => inputRef.current?.querySelector('input')?.focus(), 600);
  };

  return (
    <div className="min-h-screen bg-d-bg text-d-text font-sans overflow-x-hidden">

      {/* Scroll progress */}
      <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />

      {/* Navbar */}
      <Navbar onAnalyzeClick={scrollToInput} />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid"
      >
        {/* Glow orbs — parallax on scroll */}
        <div className="parallax-orb glow-orb w-[500px] h-[500px] bg-primary-500/20 -top-40 -left-40" />
        <div className="parallax-orb glow-orb w-[400px] h-[400px] bg-purple-500/15 -bottom-20 -right-20" />
        <div className="parallax-orb glow-orb w-[300px] h-[300px] bg-indigo-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center py-32">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-primary-300 mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Powered by Groq · Llama 3.3 70B · Free Forever
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6 animate-slide-up">
            Your LeetCode.<br />
            <span className="gradient-text">Fully Analyzed.</span>
          </h1>

          <p className="text-lg sm:text-xl text-d-muted max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in">
            One username. One click. Get your weakness report, personalized study plan,
            interview readiness score, and resume bullets — instantly.
          </p>

          {/* Search form */}
          <form
            ref={inputRef}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4 animate-slide-up"
            style={{ animationDelay: '100ms' }}
          >
            <div className="relative flex-1">
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-d-faint pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                id="hero-username-input"
                type="text"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                placeholder="Your LeetCode username…"
                autoComplete="off"
                spellCheck={false}
                className="input pl-10 h-12 text-base"
              />
            </div>
            <button
              id="hero-analyze-btn"
              type="submit"
              className="btn-primary h-12 px-6 text-base whitespace-nowrap"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L9.09 8.26 2 9.27l5 4.87-1.18 6.88L12 17.77l6.18 3.25L17 14.14l5-4.87-7.09-1.01L12 2z" />
              </svg>
              Analyze
            </button>
          </form>

          {error && (
            <p className="text-xs text-danger-400 animate-fade-in mb-3">{error}</p>
          )}
          <p className="text-xs text-d-faint">No account · No credit card · Uses LeetCode's public API</p>

          {/* Mini stats pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
            {[
              { icon: '📊', t: 'Profile Analytics' },
              { icon: '🎯', t: 'Weakness Report' },
              { icon: '📅', t: '7-Day Study Plan' },
              { icon: '📝', t: 'Resume Bullets' },
            ].map((f) => (
              <div key={f.t} className="glass px-3.5 py-2 rounded-full flex items-center gap-2 text-[13px] text-d-muted float-anim">
                <span>{f.icon}</span>
                <span>{f.t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll down hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <span className="text-[11px] text-d-faint tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4 text-d-faint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── STATS COUNTER ─────────────────────────────────────────────────── */}
      <section id="stats" className="py-20 relative">
        {/* Horizontal gradient line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

        <div className="max-w-5xl mx-auto px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="reveal text-center p-6 card hover:bg-d-card2 transition-colors"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="text-4xl font-black gradient-text mb-2">
                  <AnimatedNumber target={s.value} suffix={s.suffix} />
                </p>
                <p className="text-[12px] text-d-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="glow-orb w-96 h-96 bg-primary-500/10 top-20 right-0 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <div className="text-center mb-16">
            <p className="section-label mb-3 reveal">Everything in one place</p>
            <h2 className="text-3xl sm:text-4xl font-black text-d-text mb-4 reveal">
              Six tools. One username.
            </h2>
            <p className="text-base text-d-muted max-w-xl mx-auto reveal">
              No sign-up required. Enter your LeetCode username and get instant AI-powered analytics.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="feature-card card p-6 reveal"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-5"
                  style={{ background: f.bg, border: `1px solid ${f.color}22` }}
                >
                  {f.icon}
                </div>
                <h3 className="text-[15px] font-bold text-d-text mb-2">{f.title}</h3>
                <p className="text-[13px] text-d-muted leading-relaxed">{f.desc}</p>
                <div
                  className="mt-4 h-0.5 w-8 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 bg-d-sidebar">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-16">
            <p className="section-label mb-3 reveal">Simple as 1-2-3-4</p>
            <h2 className="text-3xl sm:text-4xl font-black text-d-text mb-4 reveal">
              From zero to insights in <span className="gradient-text">30 seconds</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-8 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-px bg-gradient-to-r from-primary-500/60 via-purple-500/40 to-primary-500/60" />

            {STEPS.map((s, i) => (
              <div key={s.n} className="reveal text-center relative" style={{ transitionDelay: `${i * 100}ms` }}>
                {/* Step number circle */}
                <div className="relative w-16 h-16 mx-auto mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-2xl">
                    {s.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-[11px] font-black text-white">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-[14px] font-bold text-d-text mb-2">{s.title}</h3>
                <p className="text-[12px] text-d-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOWCASE CARDS ─────────────────────────────────────────────────── */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left text */}
            <div className="space-y-6">
              <p className="section-label reveal-left">AI-Powered</p>
              <h2 className="text-3xl sm:text-4xl font-black text-d-text leading-tight reveal-left">
                Know exactly which<br />topics to <span className="gradient-text">focus on next</span>
              </h2>
              <p className="text-[14px] text-d-muted leading-relaxed reveal-left">
                Our AI cross-references your solved problems against a curated list of 18 core DSA
                topics required for FAANG internship interviews. Every weak area comes with a severity
                rating and a specific action to fix it.
              </p>
              <ul className="space-y-3 reveal-left">
                {[
                  'Weak areas flagged as Critical / Moderate / Minor',
                  'Strong areas identified and confirmed',
                  'Missing topics you haven\'t touched yet',
                  '0–100 interview readiness score',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] text-d-muted">
                    <svg className="w-4 h-4 text-success-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="reveal-left">
                <form onSubmit={handleSubmit} className="flex gap-3 max-w-sm">
                  <input
                    type="text" value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="input flex-1"
                  />
                  <button type="submit" className="btn-primary whitespace-nowrap">Try it →</button>
                </form>
              </div>
            </div>

            {/* Right — mock weakness card */}
            <div className="reveal-right">
              <div className="card p-6 space-y-5 relative overflow-hidden">
                <div className="glow-orb w-40 h-40 bg-primary-500/15 -top-10 -right-10" />

                <div className="flex items-center justify-between relative z-10">
                  <p className="text-[13px] font-bold text-d-text">AI Weakness Analyzer</p>
                  <span className="badge-indigo">Sample</span>
                </div>

                <div className="relative z-10 space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold text-d-muted mb-2 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-sm bg-danger-500/30" />WEAK AREAS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Dynamic Programming', 'Graphs', 'Backtracking'].map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-md bg-danger-500/15 text-danger-400 text-[11px] font-medium border border-danger-500/20">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-d-muted mb-2 flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-sm bg-success-500/30" />STRONG AREAS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Arrays', 'Strings', 'Binary Search'].map(t => (
                        <span key={t} className="px-2.5 py-1 rounded-md bg-success-500/15 text-success-400 text-[11px] font-medium border border-success-500/20">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-d-card2 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-14 h-14 relative flex-shrink-0">
                      <svg viewBox="0 0 56 56" className="-rotate-90 w-14 h-14">
                        <circle cx="28" cy="28" r="22" fill="none" stroke="#2a3548" strokeWidth="5" />
                        <circle cx="28" cy="28" r="22" fill="none" stroke="#6366f1" strokeWidth="5"
                          strokeLinecap="round" strokeDasharray="96 138" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-black text-d-text">72</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-d-text">Interview Readiness</p>
                      <p className="text-[11px] text-d-muted mt-0.5">Good progress! Focus on DP to push past 85.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-d-bg via-primary-500/5 to-d-bg" />
        <div className="glow-orb w-[600px] h-[600px] bg-primary-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <p className="section-label mb-4 reveal">Ready to level up?</p>
          <h2 className="text-4xl sm:text-5xl font-black text-d-text mb-5 reveal">
            Stop guessing.<br /><span className="gradient-text">Start improving.</span>
          </h2>
          <p className="text-base text-d-muted max-w-lg mx-auto mb-10 reveal">
            Enter your LeetCode username below and get your full AI analysis in under 30 seconds.
            No sign-up. No credit card. 100% free.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto reveal">
            <input
              type="text" value={username}
              onChange={(e) => { setUsername(e.target.value); setError(''); }}
              placeholder="Your LeetCode username"
              className="input flex-1 h-12 text-base"
            />
            <button
              id="cta-analyze-btn"
              type="submit"
              className="btn-primary h-12 px-7 text-base whitespace-nowrap"
            >
              Analyze Now ✨
            </button>
          </form>
          {error && <p className="mt-2 text-xs text-danger-400">{error}</p>}
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
