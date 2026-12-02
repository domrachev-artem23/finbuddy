import { CATEGORIES, LIMITS, money } from '../data.js';
import CatIcon from './CatIcon.jsx';
export default function BudgetPanel({ spent, month }) {
  return (
    <div>
      <h3>Бюджет на месяц <small>{month || 'все время'}</small></h3>
      {Object.keys(LIMITS).map((c) => {
        const s = spent[c] || 0, pct = Math.round((s / LIMITS[c]) * 100);
        return (
          <div className="budget" key={c}>
            <CatIcon category={c} size={42} />
            <div className="b-body">
              <div className="b-row"><span>{c}</span><small>{money(s)} / {money(LIMITS[c])}</small></div>
              <div className="bar"><i style={{ width: Math.min(pct, 100) + '%', background: CATEGORIES[c] }} /></div>
            </div>
            <b className={pct > 100 ? 'over' : ''}>{pct}%</b>
          </div>
        );
      })}
    </div>
  );
}
