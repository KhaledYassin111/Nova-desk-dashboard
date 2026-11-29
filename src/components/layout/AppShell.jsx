import { useAppContext } from '../../contexts/AppContext';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function AppShell({ activePage, onNavigate, children }) {
  const { sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed } = useAppContext();

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'sidebar-is-collapsed' : ''}`}>
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        open={sidebarOpen}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(value => !value)}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="main-panel">
        <Topbar activePage={activePage} onMenuClick={() => { if (window.matchMedia('(max-width: 900px)').matches) setSidebarOpen(true); else setSidebarCollapsed(value => !value); }} />
        <div className="page-content">{children}</div>
        <footer className="app-footer">
          <span>© 2026 NovaDesk, Inc.</span>
          <span>Made for better decisions <b>✦</b></span>
        </footer>
      </main>
    </div>
  );
}
