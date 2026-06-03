import { useState, useEffect } from 'react';
import { Logo } from './Logo.jsx';
import { Icon } from './Icon.jsx';

const LINKS = [
  ['How it works', '#how'], ['Features', '#features'],
  ['For teachers', '#teachers'], ['For schools', '#schools'], ['Pricing', '#cta'],
];

// Sticky top navigation - turns to a blurred bar after a small scroll, and
// collapses to a disclosure menu on small screens.
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const opaque = scrolled || open;
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: opaque ? 'rgba(251,248,242,.82)' : 'transparent',
      backdropFilter: opaque ? 'saturate(140%) blur(10px)' : 'none',
      WebkitBackdropFilter: opaque ? 'saturate(140%) blur(10px)' : 'none',
      borderBottom: opaque ? '1px solid var(--line)' : '1px solid transparent',
      transition: 'background .25s, border-color .25s',
    }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <Logo size={24} mark={32} />
        <nav style={{ display: 'flex', gap: 26 }} className="nav-links" aria-label="Primary">
          {LINKS.map(([t, h]) => (
            <a key={t} href={h} style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--ink-700)', whiteSpace: 'nowrap' }}
               onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-600)'}
               onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-700)'}>{t}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="/dashboard" className="btn btn-ghost nav-signin-desktop" style={{ padding: '9px 12px' }}>Sign in</a>
          <a href="/signup" className="btn btn-primary" style={{ padding: '10px 18px' }}>Start free</a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(o => !o)}
            style={{ background: 'transparent', border: '1px solid var(--line-strong)', borderRadius: 10, padding: '8px 9px', cursor: 'pointer', color: 'var(--ink-800)', alignItems: 'center' }}
          >
            <Icon name={open ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="nav-mobile-menu" aria-label="Primary"
          style={{ borderTop: '1px solid var(--line)', background: 'rgba(251,248,242,.96)', backdropFilter: 'saturate(140%) blur(10px)', WebkitBackdropFilter: 'saturate(140%) blur(10px)' }}>
          <div className="wrap" style={{ display: 'flex', flexDirection: 'column', padding: '8px 28px 20px' }}>
            {LINKS.map(([t, h]) => (
              <a key={t} href={h} onClick={() => setOpen(false)}
                style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink-800)', padding: '13px 4px', borderBottom: '1px solid var(--line)' }}>{t}</a>
            ))}
            <a href="/dashboard" onClick={() => setOpen(false)}
              style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink-800)', padding: '15px 4px 4px' }}>Sign in</a>
          </div>
        </nav>
      )}
    </header>
  );
}
