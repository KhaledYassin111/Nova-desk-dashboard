export function StatusBadge({ status }) {
  const className = status.toLowerCase().replace(/\s+/g, '-');
  return <span className={`status-badge ${className}`}><i />{status}</span>;
}
