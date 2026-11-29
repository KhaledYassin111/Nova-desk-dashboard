import { useEffect, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { AuthScreen } from './components/common/AuthScreen';
import { DashboardPage } from './pages/DashboardPage';
import { OrdersPage } from './pages/OrdersPage';
import { CustomersPage } from './pages/CustomersPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { useAppContext } from './contexts/AppContext';
const pageComponents = { Overview: DashboardPage, Orders: OrdersPage, Customers: CustomersPage, Analytics: AnalyticsPage, Settings: SettingsPage };
export default function App() {
  const { user } = useAppContext(); const [activePage, setActivePage] = useState('Overview'); const [pageKey, setPageKey] = useState(0);
  const navigate = (page) => { setActivePage(page); setPageKey(key => key + 1); };
  useEffect(() => { const handleNavigate = event => navigate(event.detail); window.addEventListener('novadesk:navigate', handleNavigate); return () => window.removeEventListener('novadesk:navigate', handleNavigate); }, []);
  if (!user) return <AuthScreen />;
  const ActivePage = pageComponents[activePage] ?? DashboardPage;
  return <AppShell activePage={activePage} onNavigate={navigate}><div className="page-transition" key={pageKey}><ActivePage /></div></AppShell>;
}
