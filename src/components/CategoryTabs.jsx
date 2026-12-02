export default function CategoryTabs({ tabs, active, counts, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((t) => (
        <button key={t} className={t === active ? 'tab active' : 'tab'} onClick={() => onChange(t)}>
          {t} ({counts[t] ?? 0})
        </button>
      ))}
    </div>
  );
}
