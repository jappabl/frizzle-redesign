import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  SquarePen, ChartLine, History, ClipboardList, Users, ChartPie,
  Settings, CreditCard, LogOut, Zap, ArrowRight, GraduationCap,
  MessageSquare, ListChecks, Check, SlidersHorizontal, Files,
  Download, FileDown, Filter, Plus, UserPlus, ArrowUp, ArrowDown, Minus,
} from 'lucide-react';
import '../styles/dashboard.css';

// lucide-react by kebab name, rendered with the .ic-lucide class so the
// dashboard CSS governs size/color per context (matches the prototype).
const ICONS = {
  'square-pen': SquarePen, 'chart-line': ChartLine, history: History,
  'clipboard-list': ClipboardList, users: Users, 'chart-pie': ChartPie,
  settings: Settings, 'credit-card': CreditCard, 'log-out': LogOut,
  zap: Zap, 'arrow-right': ArrowRight, 'graduation-cap': GraduationCap,
  'message-square': MessageSquare, 'list-checks': ListChecks, check: Check,
  'sliders-horizontal': SlidersHorizontal, files: Files, download: Download,
  'file-down': FileDown, filter: Filter, plus: Plus, 'user-plus': UserPlus,
  'arrow-up': ArrowUp, 'arrow-down': ArrowDown, minus: Minus,
};
function DIcon({ name }) {
  const C = ICONS[name];
  return C ? <C className="ic-lucide" strokeWidth={1.75} /> : null;
}

const NAV_MAIN = [
  ['workspace', 'square-pen', 'Grading workspace'],
  ['analytics', 'chart-line', 'Analytics'],
  ['history', 'history', 'Grading history'],
  ['rubric', 'clipboard-list', 'Rubric history'],
  ['roster', 'users', 'Class roster'],
  ['visualization', 'chart-pie', 'Visualization'],
];
const NAV_SECONDARY = [
  ['settings', 'settings', 'Settings'],
  ['billing', 'credit-card', 'Billing'],
];

const META = {
  workspace: { title: 'Grade with Frizzle', action: <button className="d-btn d-btn-secondary"><DIcon name="download" />Import from LMS</button> },
  analytics: { title: 'Analytics', action: <button className="d-btn d-btn-secondary"><DIcon name="file-down" />Export report</button> },
  history: { title: 'Grading history', action: <button className="d-btn d-btn-secondary"><DIcon name="filter" />This month</button> },
  rubric: { title: 'Rubric history', action: <button className="d-btn d-btn-primary"><DIcon name="plus" />New rubric</button> },
  roster: { title: 'Class roster', action: <button className="d-btn d-btn-secondary"><DIcon name="user-plus" />Add student</button> },
  visualization: { title: 'Visualization', action: null },
  settings: { title: 'Settings', action: null },
  billing: { title: 'Billing', action: null },
};

export default function Dashboard() {
  const [view, setView] = useState('workspace');
  const navigate = useNavigate();
  useEffect(() => { document.title = 'Frizzle · Grading workspace'; }, []);
  const meta = META[view];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img src="/assets/frizzle-mark.svg" alt="Frizzle" />
          <span className="word">Frizzle</span>
        </div>

        <div className="nav-label">Workspace</div>
        <nav className="nav">
          {NAV_MAIN.map(([id, icon, label]) => (
            <button key={id} className={`navitem${view === id ? ' active' : ''}`} aria-current={view === id ? 'page' : undefined} onClick={() => setView(id)}>
              <DIcon name={icon} />{label}
            </button>
          ))}
        </nav>

        <div className="side-sep" />
        <nav className="nav">
          {NAV_SECONDARY.map(([id, icon, label]) => (
            <button key={id} className={`navitem${view === id ? ' active' : ''}`} aria-current={view === id ? 'page' : undefined} onClick={() => setView(id)}>
              <DIcon name={icon} />{label}
            </button>
          ))}
          <button className="navitem" onClick={() => navigate('/')}><DIcon name="log-out" />Sign out</button>
        </nav>

        <div style={{ marginTop: 'auto' }} />

        <div className="usage">
          <div className="usage-top">
            <span className="lbl">Monthly usage</span>
            <span className="val">0<span className="max"> / 50</span></span>
          </div>
          <div className="meter"><span /></div>
          <div className="foot">50 worksheets left this month</div>
        </div>

        <div className="pro">
          <div className="ttl"><DIcon name="zap" />Unlimited grading with Pro</div>
          <div className="sub">Read every stack, no monthly cap.</div>
          <button className="up"><DIcon name="arrow-right" />Upgrade</button>
        </div>

        <div className="user">
          <div className="avatar">HL</div>
          <div style={{ minWidth: 0 }}>
            <div className="nm">Hao Lin</div>
            <div className="eml">hlincontacts@gmail.com</div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <h1>{meta.title}</h1>
          <div>{meta.action}</div>
        </header>

        <div className="canvas" key={view}>
          {view === 'workspace' && <Workspace />}
          {view === 'analytics' && <Analytics />}
          {view === 'history' && <GradingHistory />}
          {view === 'rubric' && <RubricHistory />}
          {view === 'roster' && <Roster />}
          {view === 'visualization' && <Visualization />}
          {view === 'settings' && <SettingsView />}
          {view === 'billing' && <Billing />}
        </div>
      </main>
    </div>
  );
}

function Workspace() {
  const [picks, setPicks] = useState({ grade: true, feedback: true, rubric: false });
  const toggle = (k) => setPicks((p) => ({ ...p, [k]: !p[k] }));
  return (
    <section className="d-wrap">
      <div className="hero-eyebrow d-eyebrow">Grading workspace</div>
      <h2 className="hero-h">Ready to grade?</h2>
      <p className="hero-sub">Drop your stack below. Frizzle reads every page and takes it from here.</p>

      <div className="toggles">
        <span className="pre">Frizzle will</span>
        <button className={`toggle${picks.grade ? ' on' : ''}`} aria-pressed={picks.grade} onClick={() => toggle('grade')}><DIcon name="graduation-cap" />Grade<span className="chk"><DIcon name="check" /></span></button>
        <button className={`toggle${picks.feedback ? ' on' : ''}`} aria-pressed={picks.feedback} onClick={() => toggle('feedback')}><DIcon name="message-square" />Feedback<span className="chk"><DIcon name="check" /></span></button>
        <button className={`toggle${picks.rubric ? ' on' : ''}`} aria-pressed={picks.rubric} onClick={() => toggle('rubric')}><DIcon name="list-checks" />Rubric<span className="chk"><DIcon name="check" /></span></button>
        <button className="toggle ghost"><DIcon name="sliders-horizontal" />More options</button>
      </div>

      <div className="dropzone">
        <div className="stack">
          <div className="sheet s0" />
          <div className="sheet s1" />
          <div className="sheet s2" />
          <div className="glyph"><DIcon name="files" /></div>
        </div>
        <h3 className="drop-h">Drop a stack of papers</h3>
        <p className="drop-sub">or <a>click to browse</a> from your computer</p>
        <div className="drop-types">PDF · PNG · JPG · up to 50 MB each</div>
      </div>
    </section>
  );
}

function Analytics() {
  const stats = [
    ['Worksheets graded', '342', 'up', 'arrow-up', '18 vs last month'],
    ['Average score', '81%', 'up', 'arrow-up', '3 pts'],
    ['Misconceptions flagged', '27', 'down', 'arrow-down', '5 vs last month'],
    ['Hours saved', '19', 'flat', 'minus', 'steady'],
  ];
  const misc = [
    ['bg-danger', 'Subtracts across zero incorrectly', 'Place value · Grade 4', '24'],
    ['bg-warning', 'Adds numerators and denominators', 'Fractions · Grade 5', '19'],
    ['bg-warning', 'Drops the negative sign', 'Integers · Grade 7', '15'],
    ['bg-danger', 'Reverses rate / unit setup', 'Ratios · Grade 6', '11'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <div className="d-eyebrow">This month · all classes</div>
        <h2>Where the class stands</h2>
      </div>

      <div className="stat-grid">
        {stats.map(([lbl, num, dir, icon, note]) => (
          <div className="stat" key={lbl}>
            <div className="lbl">{lbl}</div>
            <div className="num">{num}</div>
            <span className={`delta ${dir}`}><DIcon name={icon} />{note}</span>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head"><span className="h">Mastery distribution</span><span className="s">128 students</span></div>
          <div className="panel-body">
            <div className="sbar">
              <span className="bg-success" style={{ width: '58%' }} />
              <span className="bg-warning" style={{ width: '29%' }} />
              <span className="bg-danger" style={{ width: '13%' }} />
            </div>
            <div className="legend">
              <div><span className="dot bg-success" />Mastered <b>58%</b></div>
              <div><span className="dot bg-warning" />Developing <b>29%</b></div>
              <div><span className="dot bg-danger" />At risk <b>13%</b></div>
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="panel-head"><span className="h">Top misconceptions</span><span className="s">last 30 days</span></div>
          <div className="panel-body" style={{ paddingTop: 6, paddingBottom: 6 }}>
            {misc.map(([dot, t, m, cnt]) => (
              <div className="listrow" key={t}>
                <span className={`dot ${dot}`} />
                <div className="main"><div className="t">{t}</div><div className="m">{m}</div></div>
                <span className="cnt">{cnt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GradingHistory() {
  const rows = [
    ['Jun 2', 'Period 3 · Algebra I', 'Quiz 4, linear systems', '28', '84%', 'tag-pass', 'Graded'],
    ['Jun 1', 'Period 1 · Pre-Algebra', 'Unit 6 review', '31', '77%', 'tag-pass', 'Graded'],
    ['May 30', 'Period 5 · Geometry', 'Proofs warm-up', '26', '—', 'tag-warn', 'Needs review'],
    ['May 29', 'Period 3 · Algebra I', 'Exit ticket, slope', '28', '88%', 'tag-pass', 'Graded'],
    ['May 28', 'Period 2 · Math 7', 'Fractions check', '30', '71%', 'tag-pass', 'Graded'],
    ['May 28', 'Period 5 · Geometry', 'Quiz 3, angles', '25', '—', 'tag-info', 'In progress'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <h2>Grading history</h2>
      </div>
      <div className="panel">
        <table className="data">
          <thead><tr><th>Date</th><th>Class</th><th>Worksheet</th><th>Pages</th><th>Avg</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map(([date, cls, ws, pages, avg, tag, status], i) => (
              <tr key={i}>
                <td className="num">{date}</td><td>{cls}</td><td>{ws}</td>
                <td className="num">{pages}</td><td className="num">{avg}</td>
                <td><span className={`tag ${tag}`}>{status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RubricHistory() {
  const rows = [
    ['Two-step equations', '5', '8.EE.C.7', 'Jun 2', '12'],
    ['Fraction equivalence', '4', '4.NF.A.1', 'May 30', '9'],
    ['Unit rate & ratio', '6', '6.RP.A.2', 'May 28', '7'],
    ['Geometric proof, 2 column', '7', 'G.CO.C.9', 'May 24', '5'],
    ['Integer operations', '5', '7.NS.A.1', 'May 21', '8'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <h2>Rubric history</h2>
      </div>
      <div className="panel">
        <table className="data">
          <thead><tr><th>Rubric</th><th>Criteria</th><th>Standard</th><th>Last used</th><th>Worksheets</th></tr></thead>
          <tbody>
            {rows.map(([name, crit, std, last, ws], i) => (
              <tr key={i}>
                <td><span style={{ fontWeight: 600 }}>{name}</span></td>
                <td className="num">{crit}</td><td>{std}</td>
                <td className="num">{last}</td><td className="num">{ws}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Roster() {
  const rows = [
    ['AB', 'Amara Bell', 'Period 3 · Algebra I', 'bg-success', 'Mastered', 'Jun 2', '92%'],
    ['DC', 'Diego Castro', 'Period 3 · Algebra I', 'bg-warning', 'Developing', 'Jun 2', '74%'],
    ['JK', 'Jordan Kim', 'Period 1 · Pre-Algebra', 'bg-danger', 'At risk', 'Jun 1', '58%'],
    ['LO', 'Leila Osei', 'Period 5 · Geometry', 'bg-success', 'Mastered', 'May 30', '89%'],
    ['MR', 'Mateo Ruiz', 'Period 2 · Math 7', 'bg-warning', 'Developing', 'May 28', '70%'],
    ['SP', 'Sana Patel', 'Period 3 · Algebra I', 'bg-success', 'Mastered', 'Jun 2', '95%'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <div className="d-eyebrow">128 students · 5 classes</div>
        <h2>Class roster</h2>
      </div>
      <div className="panel">
        <table className="data">
          <thead><tr><th>Student</th><th>Class</th><th>Mastery</th><th>Last seen</th><th>Avg</th></tr></thead>
          <tbody>
            {rows.map(([ini, name, cls, dot, state, seen, avg], i) => (
              <tr key={i}>
                <td><div className="who"><span className="av">{ini}</span><span className="nm">{name}</span></div></td>
                <td>{cls}</td>
                <td><span className="mstate"><span className={`dot ${dot}`} />{state}</span></td>
                <td className="num">{seen}</td><td className="num">{avg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Visualization() {
  const classes = [
    ['Period 1', 'Pre-Algebra', 52, 31, 17],
    ['Period 2', 'Math 7', 61, 27, 12],
    ['Period 3', 'Algebra I', 74, 18, 8],
    ['Period 5', 'Geometry', 49, 33, 18],
  ];
  const trend = [['W1', 62, 'var(--brand-300)'], ['W2', 68, 'var(--brand-300)'], ['W3', 64, 'var(--brand-300)'], ['W4', 79, 'var(--brand-500)'], ['W5', 83, 'var(--brand-500)'], ['W6', 88, 'var(--brand-600)']];
  const gaps = [
    ['bg-danger', 'Multiplication facts', 'blocking 3 current standards', '18'],
    ['bg-warning', 'Number line & negatives', 'blocking 2 current standards', '12'],
    ['bg-warning', 'Equivalent fractions', 'blocking 2 current standards', '9'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <div className="d-eyebrow">By class · this term</div>
        <h2>Visualization</h2>
      </div>

      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="panel-head"><span className="h">Mastery by class</span>
          <span className="legend" style={{ margin: 0, gap: 14 }}>
            <div><span className="dot bg-success" />Mastered</div>
            <div><span className="dot bg-warning" />Developing</div>
            <div><span className="dot bg-danger" />At risk</div>
          </span>
        </div>
        <div className="panel-body">
          {classes.map(([p, sub, s, w, d]) => (
            <div className="barrow" key={p}>
              <div className="name">{p}<small>{sub}</small></div>
              <div className="sbar">
                <span className="bg-success" style={{ width: `${s}%` }} />
                <span className="bg-warning" style={{ width: `${w}%` }} />
                <span className="bg-danger" style={{ width: `${d}%` }} />
              </div>
              <div className="pct">{s}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head"><span className="h">Score trend</span><span className="s">6 weeks</span></div>
          <div className="panel-body">
            <div style={{ display: 'flex', alignItems: 'stretch', gap: 14, height: 140, paddingTop: 8 }}>
              {trend.map(([w, h, c]) => (
                <div key={w} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ width: '100%', height: `${h}%`, background: c, borderRadius: '6px 6px 0 0' }} />
                  </div>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--fg3)', textAlign: 'center' }}>{w}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="panel">
          <div className="panel-head"><span className="h">Prerequisite gaps</span><span className="s">traced upstream</span></div>
          <div className="panel-body" style={{ paddingTop: 6, paddingBottom: 6 }}>
            {gaps.map(([dot, t, m, cnt]) => (
              <div className="listrow" key={t}>
                <span className={`dot ${dot}`} />
                <div className="main"><div className="t">{t}</div><div className="m">{m}</div></div>
                <span className="cnt">{cnt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SettingsView() {
  const rows = [
    ['Grade by default', 'Score every stack on upload'],
    ['Write feedback', 'Return step-level notes to students'],
    ['Flag for human review', 'Surface low-confidence pages'],
  ];
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <h2>Settings</h2>
      </div>
      <div className="panel">
        <div className="panel-head"><span className="h">Grading defaults</span></div>
        <div className="panel-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {rows.map(([t, d], i) => (
            <div key={t}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t}</div>
                  <div style={{ fontSize: 13, color: 'var(--fg2)' }}>{d}</div>
                </div>
                <span className="tag tag-pass">On</span>
              </div>
              {i < rows.length - 1 && <div style={{ height: 1, background: 'var(--line)', marginTop: 14 }} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Billing() {
  return (
    <section className="d-wrapwide">
      <div className="view-head">
        <h2>Billing</h2>
      </div>
      <div className="grid-2">
        <div className="panel">
          <div className="panel-head"><span className="h">Current plan</span><span className="tag tag-mute">Free</span></div>
          <div className="panel-body">
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, letterSpacing: '-.02em' }}>$0<span style={{ fontSize: 15, color: 'var(--fg3)', fontWeight: 600 }}>/mo</span></div>
            <div style={{ margin: '14px 0 6px', fontSize: 13, color: 'var(--fg2)' }}>Worksheets this month</div>
            <div className="meter" style={{ margin: '0 0 8px' }}><span /></div>
            <div className="mono" style={{ fontSize: 13, color: 'var(--fg2)' }}>0 / 50 used</div>
          </div>
        </div>
        <div className="panel" style={{ borderColor: 'var(--brand-300)' }}>
          <div className="panel-head"><span className="h">Frizzle Pro</span><span className="tag tag-info">Recommended</span></div>
          <div className="panel-body">
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 30, letterSpacing: '-.02em' }}>$12<span style={{ fontSize: 15, color: 'var(--fg3)', fontWeight: 600 }}>/mo</span></div>
            <div style={{ margin: '14px 0', fontSize: 13.5, color: 'var(--fg1)', lineHeight: 1.7 }}>
              <div>Unlimited worksheets</div>
              <div>Priority reading queue</div>
              <div>Standards &amp; gradebook export</div>
            </div>
            <button className="d-btn d-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 11 }}><DIcon name="zap" />Upgrade to Pro</button>
          </div>
        </div>
      </div>
    </section>
  );
}
