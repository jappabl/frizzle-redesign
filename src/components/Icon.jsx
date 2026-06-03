import {
  ArrowRight,
  CircleCheck,
  CreditCard,
  ShieldCheck,
  Camera,
  Clock,
  Check,
  X,
  Plus,
  Lock,
  Database,
  Menu,
} from 'lucide-react';

// Kebab-case name → lucide-react component. Mirrors the prototype's
// `<Icon name="arrow-right" />` API so the markup ports 1:1.
const ICONS = {
  'arrow-right': ArrowRight,
  'circle-check': CircleCheck,
  'credit-card': CreditCard,
  'shield-check': ShieldCheck,
  camera: Camera,
  clock: Clock,
  check: Check,
  x: X,
  plus: Plus,
  lock: Lock,
  database: Database,
  menu: Menu,
};

export function Icon({ name, size = 20, className = '', style = {}, stroke = 1.75 }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  // The `.ic` class (width/height: 1.2em; stroke-width: 1.75) governs the
  // rendered size + stroke via CSS - matching the prototype exactly. The
  // span wrapper preserves inline alignment in non-flex contexts.
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
      <Cmp size={size} strokeWidth={stroke} className={`ic ${className}`.trim()} style={style} />
    </span>
  );
}
