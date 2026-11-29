import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export function StatCard({ title, value, change, positive = true, icon: Icon, tone = 'violet', note = 'vs. last month' }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className={`stat-icon ${tone}`}><Icon size={20} /></span>
        <span className={`trend ${positive ? 'positive' : 'negative'}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
      </div>
      <p className="stat-title">{title}</p>
      <div className="stat-bottom">
        <strong>{value}</strong>
        <span>{note}</span>
      </div>
    </article>
  );
}
