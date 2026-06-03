// Brand lockup - mark + wordmark.
export function Logo({ size = 30, color = 'var(--ink-900)', mark = 36 }) {
  return (
    <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <img src="/assets/frizzle-mark.svg" width={mark} height={mark} alt="" style={{ display: 'block' }} />
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: size, letterSpacing: '-.02em', color }}>Frizzle</span>
    </a>
  );
}
