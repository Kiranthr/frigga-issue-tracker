export default function Stats({ stats }) {
  const items = [
    ['Total issues', stats.total, 'total'],
    ['Open', stats.Open, 'open'],
    ['In progress', stats['In Progress'], 'progress'],
    ['Completed', stats.Done, 'done'],
  ];
  return (
    <div className="stats">
      {items.map(([label, value, tone]) => (
        <div className={`stat stat-${tone}`} key={label}>
          <div className="stat-topline"><span>{label}</span><span className="stat-mark" aria-hidden="true">{tone === 'done' ? '✓' : tone === 'progress' ? '↗' : tone === 'open' ? '○' : '▦'}</span></div>
          <strong>{value ?? 0}</strong>
        </div>
      ))}
    </div>
  );
}
