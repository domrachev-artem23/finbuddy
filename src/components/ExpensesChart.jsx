import { useState } from 'react';
import { CATEGORIES, money } from '../data.js';

export default function ExpensesChart({ data }) {
  const [hover, setHover] = useState(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const current = data.find((d) => d.name === hover);

  if (!total) return <p className="empty">Расходов за выбранный период нет</p>;
  return (
    <div className="chart">
      <svg viewBox="0 0 200 200" width="190" height="190" role="img" aria-label="Расходы по категориям">
        {data.map((d) => {
          const len = (d.value / total) * C;
          const el = (
            <circle key={d.name} cx="100" cy="100" r={R} fill="none" stroke={CATEGORIES[d.name]}
              strokeWidth={hover === d.name ? 34 : 26} strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset} transform="rotate(-90 100 100)"
              onMouseEnter={() => setHover(d.name)} onMouseLeave={() => setHover(null)} />
          );
          offset += len;
          return el;
        })}
        <text x="100" y="98" textAnchor="middle" className="c-main">{money(current ? current.value : total)}</text>
        <text x="100" y="118" textAnchor="middle" className="c-sub">{current ? current.name : 'Всего расходов'}</text>
      </svg>
      <ul className="legend">
        {data.map((d) => (
          <li key={d.name} className={hover === d.name ? 'on' : ''}
            onMouseEnter={() => setHover(d.name)} onMouseLeave={() => setHover(null)}>
            <i style={{ background: CATEGORIES[d.name] }} />{d.name}
            <b>{Math.round((d.value / total) * 100)}%</b><small>{money(d.value)}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
