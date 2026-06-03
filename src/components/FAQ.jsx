import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { SectionHead } from './Sections.jsx';

// Accordion of the questions teachers ask first.
export function FAQ() {
  const qs = [
    ['Do my students need an iPad or login?', 'No. Students keep working on paper exactly the way they always have. Frizzle reads the work afterward, from a phone snap, doc cam, or scanner. Zero student accounts, zero device rollout.'],
    ['How accurate is the handwriting recognition?', '97% on K–12 student handwriting in our last benchmark, including cursive, smudges, and crossed-out work. When confidence is low, Frizzle surfaces the page for a one-tap human check instead of guessing.'],
    ['Will it work with the curriculum we already use?', 'Yes. Frizzle is curriculum-agnostic: it reads any worksheet, problem set, or quiz. First-class support for Eureka, Illustrative Math, Saxon, Big Ideas, enVision, and 30+ state frameworks.'],
    ['Is student data used to train your AI?', 'Never. Student work is encrypted, scoped to your district, and not used to train models. We are FERPA & COPPA compliant, SOC 2 Type II audited, and offer a signed DPA.'],
    ['How long does setup take?', 'For an individual teacher: under 5 minutes. Sign up with school email, snap your first stack, and your dashboard is live. Districts get a dedicated rollout partner, and most schools are running in under 2 weeks.'],
    ['Can it tell me WHY a student got something wrong?', 'That is the whole point. Frizzle tags 147 named misconceptions across K–12 math, traces prerequisite gaps, and shows the exact stroke on the page where thinking went off.'],
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="sec" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        <SectionHead title="The questions teachers ask first" align="center" />
        <div style={{ marginTop: 40, borderTop: '1px solid var(--line-strong)' }}>
          {qs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: '1px solid var(--line-strong)' }}>
                <h3 style={{ margin: 0 }}>
                  <button id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 0, cursor: 'pointer', padding: '22px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontFamily: 'var(--font-sans)' }}>
                    <span style={{ fontSize: 17, fontWeight: 600, color: 'var(--ink-900)', letterSpacing: '-.01em' }}>{q}</span>
                    <span aria-hidden="true" style={{ flex: 'none', color: 'var(--ink-500)', transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform .2s var(--ease)' }}><Icon name="plus" size={22} stroke={1.8} /></span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} style={{ display: 'grid', gridTemplateRows: isOpen ? '1fr' : '0fr', transition: 'grid-template-rows .28s var(--ease)' }}>
                  <div style={{ overflow: 'hidden' }}>
                    <p style={{ margin: 0, padding: '0 60px 24px 4px', fontSize: 15.5, lineHeight: 1.6, color: 'var(--fg2)' }}>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: 32, fontSize: 15, color: 'var(--fg2)' }}>
          Still curious? <a href="/contact" style={{ color: 'var(--brand-600)', fontWeight: 600 }}>Talk to a teacher on our team →</a>
        </div>
      </div>
    </section>
  );
}
