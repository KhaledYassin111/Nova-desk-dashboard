import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);
const read = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
};

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('novadesk-theme') || 'light');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(() => read('novadesk-session', null));
  const [orders, setOrders] = useState(() => read('novadesk-orders', []));
  const [notifications, setNotifications] = useState(() => read('novadesk-notifications', [
    { id: 1, title: 'Welcome to NovaDesk', detail: 'Your workspace is ready to use.', time: 'Just now', read: false }
  ]));

  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('novadesk-theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('novadesk-orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('novadesk-notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { user ? localStorage.setItem('novadesk-session', JSON.stringify(user)) : localStorage.removeItem('novadesk-session'); }, [user]);

  const notify = (title, detail) => setNotifications((items) => [{ id: Date.now(), title, detail, time: 'Just now', read: false }, ...items]);
  const addOrder = (order) => {
    setOrders((items) => [{ ...order, id: `ND-${Date.now().toString().slice(-6)}`, date: new Date().toISOString().slice(0, 10), initials: order.customer.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase(), color: 'purple' }, ...items]);
    notify('New order created', `Order for ${order.customer} was added successfully.`);
  };
  const updateProfile = (updates) => setUser((current) => current ? { ...current, ...updates } : current);
  const value = useMemo(() => ({ theme, setTheme, toggleTheme: () => setTheme(t => t === 'light' ? 'dark' : 'light'), 
    sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed, notificationsOpen, setNotificationsOpen, profileOpen, setProfileOpen, user, setUser, orders, setOrders, addOrder, notifications, setNotifications, notify, updateProfile }),
   [theme, sidebarOpen, sidebarCollapsed, notificationsOpen, profileOpen, user, orders, notifications]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useAppContext() { const context = useContext(AppContext); if (!context) throw new Error('useAppContext must be used inside AppProvider'); return context; }
