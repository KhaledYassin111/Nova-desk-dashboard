import { useMemo, useState } from 'react';
import { Activity, ArrowDownToLine, DollarSign, ShoppingCart, Users, Plus } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/common/StatCard';
import { RevenueChart } from '../components/dashboard/RevenueChart';
import { TrafficChart } from '../components/dashboard/TrafficChart';
import { RecentOrders } from '../components/dashboard/RecentOrders';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/formatters';
export function DashboardPage() {
  const [period, setPeriod] = useState('This year'); const { user, orders } = useAppContext();
  const revenue = useMemo(() => orders.filter(o => o.status !== 'Cancelled').reduce((sum,o)=>sum+Number(o.amount||0),0),[orders]);
  const customerCount = useMemo(()=>new Set(orders.map(o=>o.email)).size,[orders]);
  const exportReport = () => { const lines=[['Metric','Value'],['Orders',orders.length],['Customers',customerCount],['Revenue',revenue.toFixed(2)],...orders.map(o=>[o.id,`${o.customer} | ${o.status} | ${o.amount}`])];const csv=lines.map(row=>row.map(x=>`"${String(x).replaceAll('"','""')}"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='novadesk-report.csv';a.click();URL.revokeObjectURL(url); };
  return <><PageHeader title={`Welcome, ${user?.name?.split(' ')[0] || 'there'} 👋`} description="Here's what's happening in your workspace today." action={<div className="header-actions"><button className="secondary-button" onClick={exportReport}><ArrowDownToLine size={17}/> Export report</button><button className="primary-button" onClick={()=>window.dispatchEvent(new CustomEvent('novadesk:navigate',{detail:'Orders'}))}><Plus size={17}/> Create order</button></div>}/><div className="overview-toolbar"><span className="live-indicator"><i/> Live workspace data</span><select className="select-control" value={period} onChange={e=>setPeriod(e.target.value)}><option>This year</option><option>This month</option><option>This week</option></select></div><section className="stats-grid"><StatCard title="Total revenue" value={formatCurrency(revenue)} change="Live" icon={DollarSign} tone="violet" note="from active orders"/><StatCard title="Total orders" value={orders.length.toLocaleString()} change="Live" icon={ShoppingCart} tone="mint" note="all saved orders"/><StatCard title="Customers" value={customerCount.toLocaleString()} change="Live" icon={Users} tone="amber" note="unique order emails"/><StatCard title="Conversion rate" value="—" change="N/A" positive={false} icon={Activity} tone="rose" note="connect store analytics"/></section><div className="dashboard-grid"><RevenueChart/><TrafficChart/></div><RecentOrders onViewAll={()=>window.dispatchEvent(new CustomEvent('novadesk:navigate',{detail:'Orders'}))}/></>;
}
