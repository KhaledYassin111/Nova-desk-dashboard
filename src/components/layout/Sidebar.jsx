import {
  LayoutDashboard, ShoppingBag, Users, ChartNoAxesCombined,
  Settings, LifeBuoy, X, ChevronRight
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useAppContext } from '../../contexts/AppContext';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, section: 'MAIN MENU' },
  { label: 'Orders', icon: ShoppingBag },
  { label: 'Customers', icon: Users },
  { label: 'Analytics', icon: ChartNoAxesCombined, section: 'INSIGHTS' },
  { label: 'Settings', icon: Settings, section: 'PREFERENCES' },
];

export function Sidebar({ activePage, onNavigate, open, collapsed, onToggleCollapse, onClose }) {
  const { user, orders } = useAppContext();
  const initials = (user?.name || 'U').split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''} ${collapsed ? 'sidebar-collapsed' : ''}`}>
        <div className="sidebar-brand">
          <Logo />
          <div className="sidebar-controls"><button className="icon-button sidebar-collapse-button" onClick={onToggleCollapse} aria-label="Collapse sidebar"><ChevronRight size={18} /></button><button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar"><X size={20} /></button></div>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">N</div>
          <div className="workspace-copy"><strong>{user?.name || 'My workspace'}</strong><span>Personal workspace</span></div>
          <ChevronRight size={16} className="muted-icon" />
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.section && <p className="nav-section">{item.section}</p>}
              <button
                className={`nav-link ${activePage === item.label ? 'active' : ''}`}
                onClick={() => { onNavigate(item.label); onClose(); }}
              >
                <item.icon size={19} strokeWidth={1.9} />
                <span>{item.label}</span>
                {item.label === 'Orders' && <span className="nav-count">{orders.length}</span>}
              </button>
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon"><LifeBuoy size={18} /></span>
            <strong>Need a hand?</strong>
            <p>Visit our help center for tips and guides.</p>
            <button onClick={() => window.alert('Help center demo')}>Get support <ChevronRight size={14} /></button>
          </div>
          <div className="profile-row">
            <div className="avatar avatar-profile">{initials}</div>
            <div className="profile-copy"><strong>{user?.name}</strong><span>{user?.email}</span></div>
            <button className="more-button" aria-label="Profile options">•••</button>
          </div>
        </div>
      </aside>
    </>
  );
}
