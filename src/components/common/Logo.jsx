import { LayoutDashboard } from 'lucide-react';

export function Logo() {
  return (
    <div className="brand">
      <span className="brand-mark"><LayoutDashboard size={21} strokeWidth={2.5} /></span>
      <span>nova<span className="brand-light">desk</span></span>
    </div>
  );
}
