import { useState, useEffect } from 'react';
import { Icon } from './Icon.jsx';
import { useCountUp } from '../lib/hooks.js';

// Hero + product mock + "Today on Frizzle" stats.
export function Hero() {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 200); return () => clearTimeout(t); }, []);
  const probs = useCountUp(142318, vis);
  const teach = useCountUp(2419, vis);
  return (
    <section id="top" className="grid-bg" style={{ position: 'relative', paddingTop: 56, paddingBottom: 40 }}>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.04fr .96fr', gap: 56, alignItems: 'center', paddingTop: 36 }}>
          {/* LEFT */}
          <div>
            <span className="pill" style={{ background: '#fff', border: '1px solid var(--line-strong)', color: 'var(--ink-700)' }}>
              <span className="dot" style={{ background: 'var(--ink-400)' }} />100,000+ problems read
            </span>
            <h1 className="h-display" style={{ margin: '22px 0 0' }}>
              The operating system for math classrooms
            </h1>
            <p className="lead" style={{ margin: '22px 0 0', maxWidth: 520 }}>
              Students keep working on paper. <strong style={{ color: 'var(--fg1)', fontWeight: 700 }}>Frizzle reads every page in real time</strong>, turning handwriting into data K-12 math has never had: who's stuck, which misconceptions are spreading, what each student needs next.
            </p>
            <div style={{ display: 'flex', gap: 14, margin: '30px 0 18px', flexWrap: 'wrap' }}>
              <a href="/signup" className="btn btn-primary btn-lg">Start free <Icon name="arrow-right" size={18} /></a>
              <a href="#how" className="btn btn-secondary btn-lg">See how it works</a>
            </div>
            <div className="reassure">
              <span><Icon name="circle-check" size={15} style={{ color: 'var(--success-500)' }} />Free for individual teachers</span>
              <span><Icon name="credit-card" size={15} />No credit card</span>
              <span><Icon name="shield-check" size={15} />FERPA &amp; COPPA compliant</span>
            </div>
          </div>
          {/* RIGHT - product mock */}
          <ClassMock />
        </div>

        {/* Today on Frizzle */}
        <div className="reveal" style={{ marginTop: 64, borderTop: '1px solid var(--line)', paddingTop: 26, display: 'flex', alignItems: 'center', gap: 48, flexWrap: 'wrap' }}>
          <span className="eyebrow">Today on Frizzle</span>
          <Stat n={Math.round(probs).toLocaleString()} l="problems read" />
          <Stat n={Math.round(teach).toLocaleString()} l="teachers" />
          <Stat n="~8 min" l="avg. per class" />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 34, letterSpacing: '-.02em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{n}</span>
      <span style={{ fontSize: 13, color: 'var(--fg2)', marginTop: 6 }}>{l}</span>
    </div>
  );
}

// The problems Frizzle "reads" in the hero mock.
const PROBS = [
  { n: '1.', q: 'Solve 3(x + 2) = 21', lines: ['3x + 6 = 21', '3x = 15', 'x = 5'], ok: true },
  { n: '2.', q: 'Solve 2x − 5 = 4x + 3', lines: ['−5 − 3 = 4x − 2x', '−8 = 2x', 'x = 4'], ok: false },
  { n: '3.', q: 'Factor x² − 9', lines: ['(x − 3)(x + 3)'], ok: true },
];

// Review timeline: for each problem, draw the loop, then pop the verdict.
// `current` = problem under review; `revealed` = verdict shown. -1 = reset (all idle).
const REVIEW_STEPS = [
  { current: 0, revealed: false, ms: 950 },   // loop draws around #1
  { current: 0, revealed: true, ms: 1100 },   //   ...then ✓ pops
  { current: 1, revealed: false, ms: 950 },   // loop draws around #2
  { current: 1, revealed: true, ms: 1100 },   //   ...then ✗ pops
  { current: 2, revealed: false, ms: 950 },   // loop draws around #3
  { current: 2, revealed: true, ms: 1700 },   //   ...then ✓ pops, hold
  { current: -1, revealed: false, ms: 650 },  // clear, then loop
];

function ClassMock() {
  const [reduced] = useState(() =>
    typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [si, setSi] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setSi(s => (s + 1) % REVIEW_STEPS.length), REVIEW_STEPS[si].ms);
    return () => clearTimeout(t);
  }, [si, reduced]);

  const { current, revealed } = REVIEW_STEPS[si];
  // Active problem shows the loop; past + active-revealed problems show the verdict.
  const statusFor = (i) => {
    if (reduced) return { active: false, revealed: true };
    if (current === -1) return { active: false, revealed: false };
    if (i < current) return { active: false, revealed: true };
    if (i === current) return { active: true, revealed };
    return { active: false, revealed: false };
  };

  return (
    <div className="reveal in" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      {/* caption pill */}
      <div style={{ marginBottom: 12, marginLeft: 4, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--ink-900)', color: '#fff', fontSize: 13, fontWeight: 600, padding: '8px 14px', borderRadius: 999, boxShadow: 'var(--shadow-md)', whiteSpace: 'nowrap' }}>
        <Icon name="camera" size={15} /> Snap a stack. Get a class.
      </div>
      <div className="card" style={{ padding: 18, boxShadow: 'var(--shadow-lg)', width: '100%' }}>
        {/* header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap' }}>Period 3 · Algebra I</div>
            <div style={{ fontSize: 12, color: 'var(--fg2)' }}>Mr. Vega</div>
          </div>
          <span className="pill" style={{ background: '#fff', border: '1px solid var(--line-strong)', color: 'var(--ink-700)', fontSize: 11.5 }}>
            <span className="dot live-dot" style={{ background: 'var(--danger-500)' }} /> Live
          </span>
        </div>
        {/* paper */}
        <div style={{ borderRadius: 12, border: '1px solid var(--line)', background: '#fff', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '1px solid var(--line)', background: 'var(--paper)' }}>
            <span style={{ fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap' }}>Maya R.</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg3)', whiteSpace: 'nowrap' }}>Unit 4 · Quiz · 10/14</span>
          </div>
          <div style={{ padding: '12px 16px 14px', backgroundImage: 'repeating-linear-gradient(transparent,transparent 29px,rgba(47,119,214,.10) 29px,rgba(47,119,214,.10) 30px)', backgroundPositionY: '8px' }}>
            {PROBS.map((p, i) => {
              const s = statusFor(i);
              return <Prob key={i} n={p.n} q={p.q} lines={p.lines} ok={p.ok} active={s.active} revealed={s.revealed} last={i === PROBS.length - 1} />;
            })}
          </div>
        </div>
        {/* footer: score + needs */}
        <div style={{ display: 'grid', gridTemplateColumns: '92px 1fr', gap: 12, marginTop: 14, alignItems: 'stretch' }}>
          <div style={{ background: 'var(--paper-2)', borderRadius: 12, padding: '12px 10px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg3)', textTransform: 'uppercase', letterSpacing: '.06em' }}>Score</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, lineHeight: 1.1 }}>3/10</div>
            <span className="pill" style={{ background: 'var(--warning-100)', color: 'var(--warning-ink)', fontSize: 11, padding: '2px 9px' }}>C</span>
          </div>
          <div style={{ background: 'var(--paper-2)', border: '1px solid var(--line)', borderRadius: 12, padding: '11px 13px' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ink-900)', marginBottom: 4 }}>What Maya needs</div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-700)', lineHeight: 1.45 }}>Moving terms across the equals sign: the sign flips when you subtract <span style={{ fontFamily: 'var(--font-mono)' }}>2x</span> from both sides.</div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12, color: 'var(--fg2)' }}>
          <span><Icon name="clock" size={13} style={{ color: 'var(--fg3)' }} /> Class read in ~8 min</span>
          <span style={{ fontWeight: 600 }}>23 of 28 papers</span>
        </div>
      </div>
    </div>
  );
}

function Prob({ n, q, lines, ok, active, revealed, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : 10 }}>
      <div style={{ display: 'flex', gap: 6, fontSize: 12.5, color: 'var(--ink-700)', fontWeight: 600 }}><span style={{ color: 'var(--fg3)' }}>{n}</span>{q}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-hand)', fontWeight: 600, fontSize: 19, color: 'var(--ink-800)', lineHeight: 1.35, paddingLeft: 14 }}>
          {lines.map((l, i) => {
            const isLast = i === lines.length - 1;
            if (!isLast) return <div key={i}>{l}</div>;
            // The loop circles the answer line only, so it stays snug (and
            // consistent) whether the work is one line or several.
            return (
              <div key={i} style={{ position: 'relative', display: 'inline-block' }}>
                {l}
                {active && (
                  <div className={`review-loop-wrap${revealed ? ' is-out' : ''}`} aria-hidden="true" style={{ position: 'absolute', top: -6, left: -7, right: -9, bottom: -4, pointerEvents: 'none' }}>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style={{ display: 'block', overflow: 'visible' }}>
                      <path className="review-loop" d="M13 52 C 7 26, 32 11, 53 12 C 80 13, 95 31, 91 53 C 88 73, 64 90, 44 87 C 22 84, 9 67, 17 46" pathLength="100" fill="none" stroke="var(--brand-500)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {/* verdict - pops in once the loop has finished */}
        <span style={{ marginBottom: 2, minWidth: 20, display: 'inline-flex', justifyContent: 'center', flex: 'none' }}>
          {revealed && (
            <span className="verdict-pop" style={{ display: 'inline-flex', color: ok ? 'var(--success-500)' : 'var(--danger-500)' }}>
              <Icon name={ok ? 'check' : 'x'} size={16} stroke={2.5} />
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
