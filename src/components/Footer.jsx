import { Logo } from './Logo.jsx';

export function Footer() {
  const cols = [
    ['Product', [['For teachers', '#teachers'], ['For schools', '#schools'], ['For districts', '#schools'], ['Pricing', '#cta'], ['Security', '#privacy']]],
    ['Resources', [['Features', '#features'], ['Case studies', '/case-studies'], ['Articles', '/articles'], ['Help center', '/help'], ['FAQ', '#faq']]],
    ['Company', [['About', '/about'], ['Contact', '/contact'], ['Careers', '/careers']]],
    ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms'], ['FERPA', '/legal/ferpa'], ['Sub-processors', '/legal/sub-processors']]],
  ];
  return (
    <footer style={{ background: 'var(--paper)', borderTop: '1px solid var(--line)', paddingTop: 56 }}>
      <div className="wrap">
        <div className="foot-grid" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr 1fr', gap: 32, paddingBottom: 44 }}>
          <div style={{ maxWidth: 280 }}>
            <Logo size={22} mark={30} />
            <p style={{ fontSize: 14, color: 'var(--fg2)', lineHeight: 1.55, margin: '16px 0 0' }}>The operating system for math classrooms.</p>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--ink-400)', marginBottom: 14 }}>{h}</div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                {items.map(([label, href]) => <li key={label}><a href={href} style={{ fontSize: 14, color: 'var(--ink-700)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-700)'}>{label}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--line)', padding: '22px 0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <span style={{ fontSize: 13, color: 'var(--fg3)' }}>© 2026 Frizzle, Inc. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {['FERPA', 'COPPA', 'SOC 2 Type II'].map(b => (
              <span key={b} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-500)', padding: '5px 11px', border: '1px solid var(--line)', borderRadius: 999 }}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
