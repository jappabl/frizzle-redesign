import { useReveal } from './lib/hooks.js';
import { Nav } from './components/Nav.jsx';
import { Hero } from './components/Hero.jsx';
import { HowItWorks, Features, Schools, Privacy, CTA } from './components/Sections.jsx';
import { FAQ } from './components/FAQ.jsx';
import { Footer } from './components/Footer.jsx';

// Assembles the marketing page.
export default function App() {
  useReveal();
  return (
    <>
      <a href="#top" className="skip-link">Skip to content</a>
      <Nav />
      <Hero />
      <HowItWorks />
      <Features />
      <Schools />
      <Privacy />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
