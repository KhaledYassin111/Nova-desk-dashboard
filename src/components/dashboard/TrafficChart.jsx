import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
const palette = ['#635bff','#16b8a6','#f5a524','#ec6b9a'];
export function TrafficChart() {
  const { orders } = useAppContext();
  const statusData=useMemo(()=>['Completed','Processing','Pending','Cancelled'].map((name,index)=>({name,value:orders.filter(order=>order.status===name).length,color:palette[index]})).filter(item=>item.value>0),[orders]);
  const total=statusData.reduce((sum,item)=>sum+item.value,0);
  return <section className="panel traffic-panel"><div className="panel-heading"><div><h2>Order status</h2><p>Breakdown of your saved orders</p></div><span className="live-indicator"><i/> Live data</span></div>{total>0?<><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="88%" paddingAngle={4} stroke="none">{statusData.map(item=><Cell key={item.name} fill={item.color}/>)}</Pie><Tooltip formatter={value=>`${value} orders`} contentStyle={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:10}}/></PieChart></ResponsiveContainer><div className="donut-center"><strong>{total}</strong><span>Orders</span></div></div><div className="traffic-legend">{statusData.map(item=><div key={item.name}><span><i style={{background:item.color}}/>{item.name}</span><strong>{item.value}</strong></div>)}</div></>:<div className="chart-empty"><strong>No order activity yet</strong><span>Create your first order to see a live breakdown here.</span></div>}</section>;
}
