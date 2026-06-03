import { useState, useEffect } from 'react';
import { Icon } from './Icon.jsx';

// how it works, feature blocks, schools, privacy, CTA
function Eyebrow({ children }) { return <span className="eyebrow">{children}</span>; }

export function SectionHead({ eyebrow, title, lead, align = 'left' }) {
  return (
    <div className="reveal" style={{ maxWidth: 680, margin: align === 'center' ? '0 auto' : 0, textAlign: align }}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="h2" style={{ margin: eyebrow ? '14px 0 0' : 0 }}>{title}</h2>
      {lead && <p className="lead" style={{ margin: '16px 0 0' }}>{lead}</p>}
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    ['01', 'Snap a stack', 'Phone, doc cam, or scanner. Pages link to students automatically.', '~30s for a class'],
    ['02', 'Frizzle reads every step', 'Computer vision parses the work, not just the answer, tagging each misconception.', '~8 min per class'],
    ['03', 'See the whole class', 'Live dashboards: who’s stuck, what’s spreading, what to teach next.', 'Updated live'],
  ];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [reduced] = useState(() =>
    typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  // Autoplay yields to the user: it stops on hover, on keyboard focus, once a
  // step is clicked, and entirely under reduced-motion (WCAG 2.2.2).
  useEffect(() => {
    if (paused || interacted || reduced) return;
    const id = setInterval(() => setActive(a => (a + 1) % 3), 3500);
    return () => clearInterval(id);
  }, [paused, interacted, reduced]);
  return (
    <section id="how" className="sec" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <SectionHead eyebrow="How Frizzle works" title="From paper to insight in three steps" />
        <div className="how-grid" style={{ display: 'grid', gridTemplateColumns: '0.82fr 1.18fr', gap: 40, marginTop: 44, alignItems: 'center' }}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
          {/* step rail */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {steps.map(([n, t, d, time], i) => {
              const on = active === i;
              return (
                <button key={n} onClick={() => { setActive(i); setInteracted(true); }} aria-pressed={on} style={{ textAlign: 'left', cursor: 'pointer', background: on ? '#fff' : 'transparent', border: '1px solid ' + (on ? 'var(--line)' : 'transparent'), borderRadius: 14, padding: '16px 18px', boxShadow: on ? 'var(--shadow-sm)' : 'none', transition: 'all .25s var(--ease)', fontFamily: 'var(--font-sans)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color: on ? 'var(--ink-900)' : 'var(--ink-400)', width: 22 }}>{n}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-.015em', color: on ? 'var(--ink-900)' : 'var(--ink-500)' }}>{t}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateRows: on ? '1fr' : '0fr', transition: 'grid-template-rows .3s var(--ease)' }}>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ paddingLeft: 34, paddingTop: 8 }}>
                        <div style={{ fontSize: 14, color: 'var(--fg2)', lineHeight: 1.5 }}>{d}</div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 12, color: 'var(--ink-500)' }}><Icon name="clock" size={13} stroke={1.7} />{time}</div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          {/* live stage */}
          <div style={{ position: 'relative', minHeight: 332 }}>
            <PipelineStage active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PipelineStage({ active }) {
  return (
    <div className="card" style={{ height: 332, boxShadow: 'var(--shadow-md)', overflow: 'hidden', position: 'relative', background: '#fff' }}>
      {active === 0 && <StageSnap />}
      {active === 1 && <StageRead />}
      {active === 2 && <StageSee />}
    </div>
  );
}

function StageSnap() {
  const lines = ['3(x + 2) = 21', '3x + 6 = 21', 'x = 5'];
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--paper)' }}>
      {[-1, 0, 1].map(i => (
        <div key={i} style={{ position: 'absolute', width: 184, height: 240, background: '#fff', border: '1px solid var(--line-strong)', borderRadius: 12, boxShadow: 'var(--shadow-md)', transform: `rotate(${i * 7}deg) translateX(${i * 30}px)`, padding: '18px 16px', backgroundImage: 'repeating-linear-gradient(transparent,transparent 25px,rgba(47,119,214,.10) 25px,rgba(47,119,214,.10) 26px)' }}>
          <div style={{ fontFamily: 'var(--font-hand)', fontSize: 19, color: 'var(--ink-800)', lineHeight: 1.37 }}>{lines.map((l, j) => <div key={j}>{l}</div>)}</div>
        </div>
      ))}
      <div style={{ position: 'absolute', bottom: 18, display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--ink-900)', color: '#fff', fontSize: 12.5, fontWeight: 600, padding: '8px 14px', borderRadius: 999, boxShadow: 'var(--shadow-md)' }}><Icon name="camera" size={14} /> 28 pages · one snap</div>
    </div>
  );
}

function StageRead() {
  const rows = [['3x + 6 = 21', null], ['3x = 15', null], ['x = 5', 'ok'], ['−8 = 2x', null], ['x = 4', 'bad']];
  return (
    <div style={{ position: 'absolute', inset: 0, padding: 24, background: '#fff' }}>
      <div style={{ position: 'relative', height: '100%', border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden', background: 'var(--paper)', padding: '18px 22px', backgroundImage: 'repeating-linear-gradient(transparent,transparent 33px,rgba(47,119,214,.09) 33px,rgba(47,119,214,.09) 34px)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg3)', letterSpacing: '.05em', marginBottom: 6 }}>MAYA R. · PARSING</div>
        {rows.map(([l, mark], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 34 }}>
            <span style={{ fontFamily: 'var(--font-hand)', fontSize: 21, color: mark === 'bad' ? 'var(--danger-600)' : 'var(--ink-800)' }}>{l}</span>
            {mark === 'ok' && <span style={{ color: 'var(--success-500)' }}><Icon name="check" size={16} stroke={2.4} /></span>}
            {mark === 'bad' && <span className="chip" style={{ background: 'var(--danger-100)', borderColor: 'transparent', color: 'var(--danger-ink)', padding: '1px 8px', fontSize: 10.5, fontWeight: 600 }}>Sign error</span>}
          </div>
        ))}
        {/* scan line */}
        <div className="scanline" style={{ position: 'absolute', left: 0, right: 0, height: 2, background: 'var(--ink-900)', boxShadow: '0 0 12px 2px rgba(27,26,23,.25)' }} />
      </div>
    </div>
  );
}

function StageSee() {
  const roster = [['MR', 'Maya R.', 71, 'var(--warning-500)'], ['AM', 'Alex M.', 94, 'var(--success-500)'], ['JK', 'Jaden K.', 52, 'var(--danger-500)']];
  return (
    <div style={{ position: 'absolute', inset: 0, padding: 24, background: '#fff', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 14 }}>
        {[['Mastered', 68, 'var(--success-500)'], ['Developing', 24, 'var(--warning-500)'], ['At risk', 8, 'var(--danger-500)']].map(([l, v, c]) => (
          <div key={l} style={{ flex: 1, background: 'var(--paper-2)', borderRadius: 12, padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--fg2)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: c }} />{l}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, letterSpacing: '-.02em', marginTop: 4 }}>{v}%</div>
          </div>
        ))}
      </div>
      <div style={{ border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden', flex: 1 }}>
        {roster.map(([ini, name, m, c], i) => (
          <div key={ini} style={{ display: 'grid', gridTemplateColumns: '1fr 90px', alignItems: 'center', padding: '11px 14px', borderBottom: i < 2 ? '1px solid var(--line)' : 'none' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13.5, fontWeight: 600 }}><span style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--paper-2)', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{ini}</span>{name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ flex: 1, height: 6, background: 'var(--line)', borderRadius: 999, overflow: 'hidden' }}><span style={{ display: 'block', width: m + '%', height: '100%', background: c }} /></span><span className="mono" style={{ fontSize: 12.5, fontWeight: 600, color: c }}>{m}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Feature row: text + a product visual, alternating
function FeatureRow({ id, eyebrow, title, lead, bullets, reverse, visual }) {
  return (
    <div id={id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center', padding: '64px 0' }} className="feat-row">
      <div className="reveal" style={{ order: reverse ? 2 : 1 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="h2" style={{ fontSize: 'clamp(1.5rem,1.2rem+1.2vw,2rem)', margin: '14px 0 0' }}>{title}</h3>
        <p className="lead" style={{ fontSize: 17, margin: '14px 0 22px' }}>{lead}</p>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bullets.map(([b, d], i) => (
            <li key={i} style={{ display: 'flex', gap: 12 }}>
              <span style={{ flex: 'none', marginTop: 1, color: 'var(--success-600)' }}><Icon name="check" size={19} stroke={2.2} /></span>
              <span style={{ fontSize: 15, lineHeight: 1.5 }}><strong style={{ fontWeight: 700 }}>{b}</strong> <span style={{ color: 'var(--fg2)' }}>{d}</span></span>
            </li>
          ))}
        </ul>
      </div>
      <div className="reveal" style={{ order: reverse ? 1 : 2 }}>{visual}</div>
    </div>
  );
}

function PathsVisual() {
  const paths = [['A', 'Factoring', '2(x² − 4) = 0 → x = ±2'], ['B', 'Square root', 'x² = 4 → x = ±2'], ['C', 'Quadratic formula', 'x = ±√(8/2) → x = ±2']];
  return (
    <div className="card" style={{ padding: 20, boxShadow: 'var(--shadow-md)' }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Solve: 2x² − 8 = 0</div>
      <div style={{ fontSize: 12, color: 'var(--fg3)', marginBottom: 14 }}>Three valid approaches, all credited.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {paths.map(([l, n, w]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', border: '1px solid var(--line)', borderRadius: 12, background: 'var(--paper)' }}>
            <span style={{ width: 26, height: 26, borderRadius: 8, background: 'var(--ink-900)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{l}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: 'var(--fg3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '.05em' }}>Path {l} · {n}</div>
              <div style={{ fontFamily: 'var(--font-hand)', fontSize: 19, color: 'var(--ink-800)', lineHeight: 1.1 }}>{w}</div>
            </div>
            <span style={{ color: 'var(--success-600)', flex: 'none' }}><Icon name="circle-check" size={20} stroke={1.8} /></span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, fontSize: 13, color: 'var(--ink-700)' }}><strong>Three students, three methods, one answer.</strong></div>
    </div>
  );
}

function ModelVisual() {
  const items = [['147', 'named misconceptions, mapped to standards'], ['1.4M', 'pages of K-12 student work'], ['97%', 'handwriting recognition accuracy']];
  return (
    <div className="card" style={{ padding: 24, boxShadow: 'var(--shadow-md)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {items.map(([n, l]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 40, letterSpacing: '-.03em', lineHeight: 1, minWidth: 96, fontVariantNumeric: 'tabular-nums' }}>{n}</span>
            <span style={{ fontSize: 14.5, color: 'var(--fg2)', lineHeight: 1.4 }}>{l}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--line)', fontSize: 13.5, color: 'var(--ink-700)', lineHeight: 1.5 }}>
        Every flag links back to the <strong>exact stroke</strong> where the thinking went off.
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="sec" style={{ paddingTop: 88, paddingBottom: 40 }}>
      <div className="wrap">
        <SectionHead title="Frizzle sees the thinking, not just the answer."
          lead="Most tools mark the answer. Frizzle reads the thinking behind it, in the student's own handwriting." />
        <div id="teachers">
          <FeatureRow eyebrow="For teachers" title="Snap once. Read a class."
            lead="Stop grading on Sundays. Photograph a stack and Frizzle reads every page in seconds: handwriting, multiple solution paths, partial credit."
            bullets={[['Reads any handwriting.', 'Print, cursive, scribbled, sideways.'], ['Understands multiple paths.', 'Three ways to solve? Three students get credit.'], ['Step-level feedback.', 'Not just "wrong," but where the thinking went off.']]}
            visual={<PathsVisual />} />
          <FeatureRow reverse eyebrow="The model" title="Trained on the way kids actually think."
            lead="Frizzle’s model was built on 1.4 million pages of real K-12 student work, so it reads the messy, partial ways students actually reach answers."
            bullets={[['147 named misconceptions', 'across K-12 math, mapped to standards.'], ['Prerequisite tracing.', 'Knows when a 7th-grade error is really a 4th-grade gap.'], ['Shows its work.', 'Every flag links back to the exact stroke.']]}
            visual={<ModelVisual />} />
        </div>
      </div>
    </section>
  );
}

export function Schools() {
  const tiles = [['Mastered', '68%', '↑ 12 this week', 'success'], ['Developing', '24%', '↑ 4', 'warning'], ['At risk', '8%', '2 new', 'danger'], ['Engagement', '94%', 'steady', 'info']];
  const students = [['AM', 'Alex M.', '94%', 'None'], ['MR', 'Maya R.', '71%', 'Sign errors'], ['JK', 'Jaden K.', '52%', 'Distributive'], ['SP', 'Sara P.', '88%', '↑ improving'], ['TC', 'Theo C.', '91%', 'None']];
  const dotFor = { success: 'var(--success-500)', warning: 'var(--warning-500)', danger: 'var(--danger-500)', info: 'var(--info-500)' };
  return (
    <section id="schools" className="sec" style={{ background: 'var(--ink-900)', color: '#fff', backgroundImage: 'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)', backgroundSize: '26px 26px' }}>
      <div className="wrap">
        <div className="reveal" style={{ maxWidth: 680 }}>
          <span className="eyebrow" style={{ color: 'rgba(255,255,255,.72)' }}>For schools &amp; districts</span>
          <h2 className="h2" style={{ margin: '14px 0 0', color: '#fff' }}>A live nervous system for math.</h2>
          <p className="lead" style={{ margin: '16px 0 0', color: 'rgba(255,255,255,.78)' }}>One classroom shows a few students. A whole school shows where math is breaking down across periods, grades, and buildings, so coaches and admins know where to invest and what to reteach.</p>
        </div>
        <div className="sch-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 22, marginTop: 44, alignItems: 'start' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {tiles.map(([l, v, t, c]) => (
              <div key={l} className="reveal" style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 16, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,.6)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: dotFor[c] }} />{l}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 38, letterSpacing: '-.03em', marginTop: 8, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
                <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,.66)', marginTop: 2 }}>{t}</div>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 64px 120px', gap: 10, padding: '12px 16px', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'rgba(255,255,255,.66)', textTransform: 'uppercase', letterSpacing: '.06em', borderBottom: '1px solid rgba(255,255,255,.1)' }}>
              <span>Student</span><span>Mastery</span><span>Misconception</span>
            </div>
            {students.map(([i, n, m, mis]) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 64px 120px', gap: 10, padding: '11px 16px', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13.5, fontWeight: 500 }}><span style={{ width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,255,255,.1)', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i}</span>{n}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 600 }}>{m}</span>
                <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,.6)' }}>{mis}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Privacy() {
  const rows = [
    ['shield-check', 'Federal compliant', 'Full FERPA and COPPA compliance, SOC 2 Type II audited annually.'],
    ['lock', 'End-to-end encrypted', 'AES-256 at rest, TLS 1.3 in transit. Student PII never leaves your district.'],
    ['database', 'Your data, always', 'One-click export and deletion on request, and we never train on student work.'],
  ];
  const badges = ['FERPA', 'COPPA', 'SOC 2 Type II'];
  return (
    <section id="privacy" className="sec">
      <div className="wrap">
        <SectionHead title="Student privacy, built in from the first line."
          lead="Student work never trains our model, and the data always stays yours." />
        {/* One credible data-handling panel rather than three identical cards. */}
        <div className="reveal card" style={{ marginTop: 44, padding: 0, overflow: 'hidden' }}>
          {rows.map(([ic, t, d], i) => (
            <div key={t} style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 18, alignItems: 'start', padding: '22px 24px', borderBottom: i < rows.length - 1 ? '1px solid var(--line)' : 'none' }}>
              <span style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--line-strong)', background: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-800)' }}><Icon name={ic} size={22} stroke={1.6} /></span>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-.01em', margin: '2px 0 6px' }}>{t}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--fg2)', margin: 0 }}>{d}</p>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '16px 24px', background: 'var(--paper-2)', borderTop: '1px solid var(--line)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--ink-500)' }}>Independently verified</span>
            <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {badges.map(b => (
                <span key={b} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-700)', padding: '5px 11px', border: '1px solid var(--line-strong)', borderRadius: 999, background: '#fff' }}>{b}</span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section id="cta" className="sec grid-bg" style={{ textAlign: 'center' }}>
      <div className="wrap reveal" style={{ maxWidth: 720 }}>
        <span className="pill" style={{ background: '#fff', border: '1px solid var(--line-strong)', color: 'var(--ink-700)' }}><span className="dot" style={{ background: 'var(--success-500)' }} />Free for individual teachers, forever</span>
        <h2 className="h1" style={{ margin: '20px 0 0' }}>See your first class before lunch tomorrow.</h2>
        <p className="lead" style={{ margin: '18px auto 0', maxWidth: 560 }}>Sign up with your school email, snap a stack, and get your first dashboard in under 5 minutes. No setup calls, no procurement, no IT.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', margin: '28px 0 18px', flexWrap: 'wrap' }}>
          <a href="/signup" className="btn btn-primary btn-lg">Start free <Icon name="arrow-right" size={18} /></a>
          <a href="/contact" className="btn btn-secondary btn-lg">Talk to a teacher</a>
        </div>
        <div className="reassure" style={{ justifyContent: 'center' }}>
          <span><Icon name="check" size={15} stroke={2} />No credit card</span>
          <span><Icon name="check" size={15} stroke={2} />5-min setup</span>
          <span><Icon name="check" size={15} stroke={2} />FERPA &amp; COPPA</span>
          <span><Icon name="check" size={15} stroke={2} />Cancel anytime</span>
        </div>
      </div>
    </section>
  );
}
