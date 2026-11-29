import { ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { useAppContext } from '../../contexts/AppContext';
export function RecentOrders({ onViewAll }) {
  const { orders } = useAppContext();
  return <section className="panel recent-orders-panel"><div className="panel-heading"><div><h2>Recent orders</h2><p>You have {orders.length} saved transactions</p></div><button className="text-button" onClick={onViewAll}>View all <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table className="data-table recent-table"><thead><tr><th>Customer</th><th>Order ID</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>{orders.slice(0,5).map(order=><tr key={order.id}><td><div className="customer-cell"><span className={`avatar ${order.color||'purple'}`}>{order.initials||'CU'}</span><span><strong>{order.customer}</strong><small>{order.email}</small></span></div></td><td className="muted-cell">{order.id}</td><td className="muted-cell">{new Date(`${order.date}T00:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</td><td><strong>{formatCurrency(order.amount)}</strong></td><td><StatusBadge status={order.status}/></td></tr>)}</tbody></table></div></section>;
}
