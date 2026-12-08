import { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryTabs from './components/CategoryTabs.jsx';
import AddTransactionButton from './components/AddTransactionButton.jsx';
import ExpensesChart from './components/ExpensesChart.jsx';
import BudgetPanel from './components/BudgetPanel.jsx';
import CatIcon from './components/CatIcon.jsx';
import Avatar from './components/Avatar.jsx';
import { Wallet, MinusCircle, CircleDollarSign, PiggyBank, ArrowUp, Bell, ChevronDown, Trash2 } from 'lucide-react';
import { NAV, TAB_CATEGORIES, CATEGORIES, money, initialTransactions } from './data.js';

const ALL = 'Все транзакции';
const typeIcons = {
  income: { Icon: Wallet, color: '#22c55e' },
  expense: { Icon: MinusCircle, color: '#ef4444' },
};

function DescriptionIcon({ type }) {
  const { Icon, color } = typeIcons[type];
  return (
    <span className="cat-icon" style={{ width: 32, height: 32, background: color + '22', color }} aria-hidden="true">
      <Icon size={17} />
    </span>
  );
}

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [page, setPage] = useState('Главная');
  const [query, setQuery] = useState('');
  const [month, setMonth] = useState('2026-10');
  const [tab, setTab] = useState(ALL);
  const [sort, setSort] = useState('date-desc');
  const [selected, setSelected] = useState([]);

  // Фильтр по поиску и месяцу (вкладки считают количество уже по нему)
  const base = useMemo(() => transactions
    .filter((t) => !month || t.date.startsWith(month))
    .filter((t) => (t.title + t.category).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => ({
      'date-desc': b.date.localeCompare(a.date), 'date-asc': a.date.localeCompare(b.date),
      'sum-desc': b.amount - a.amount, 'sum-asc': a.amount - b.amount })[sort]), [transactions, month, query, sort]);

  const visible = tab === ALL ? base : base.filter((t) => t.category === tab);
  const counts = { [ALL]: base.length };
  TAB_CATEGORIES.forEach((c) => { counts[c] = base.filter((t) => t.category === c).length; });

  const income = base.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = base.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const spent = {};
  base.filter((t) => t.type === 'expense').forEach((t) => { spent[t.category] = (spent[t.category] || 0) + t.amount; });
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const deleteTransaction = (id) => {
    setTransactions((rows) => rows.filter((row) => row.id !== id));
    setSelected((ids) => ids.filter((selectedId) => selectedId !== id));
  };
  const chartData = Object.keys(CATEGORIES).map((name) => ({
    name, value: base.filter((t) => t.type === 'expense' && t.category === name).reduce((s, t) => s + t.amount, 0),
  })).filter((d) => d.value > 0);

  useEffect(() => { document.title = `FinBuddy · баланс ${money(income - expense)}`; }, [income, expense]);

  const stats = [
    ['Доходы', money(income), '+12%', typeIcons.income.Icon, typeIcons.income.color],
    ['Расходы', money(expense), '+8%', typeIcons.expense.Icon, typeIcons.expense.color],
    ['Баланс', money(income - expense), '+15%', CircleDollarSign, '#0ea5e9'], ['Накопления', money(120000), '+10%', PiggyBank, '#8b5cf6'],
  ];
  const monthLabel = month ? new Date(month + '-01').toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }) : '';

  return (
    <div className="layout">
      <Sidebar items={NAV} active={page} onSelect={setPage} />
      <main>
        <header className="top">
          <SearchBar query={query} onQuery={setQuery} month={month} onMonth={setMonth} />
          <AddTransactionButton onAdd={(t) => setTransactions([t, ...transactions])} />
          <button className="bell" aria-label="Уведомления"><Bell size={22} /><i>3</i></button>
          <div className="profile"><Avatar /><div><b>Иван Петров</b><small>Пользователь</small></div><ChevronDown size={18} /></div>
        </header>
        <div className="cols">
          <div className="left">
            <section className="stats">
              {stats.map(([label, value, delta, Icon, color]) => (
                <div className="stat" key={label}>
                  <span className="tile" style={{ background: color + '22', color }}><Icon size={28} /></span>
                  <div><span>{label}</span><b>{value}</b>
                    <em className={label === 'Расходы' ? 'bad' : ''}><ArrowUp size={14} />{delta}</em>
                    <small>по сравнению с прошлым месяцем</small></div>
                </div>
              ))}
            </section>
            <section className="panel">
              <div className="panel-top">
                <CategoryTabs tabs={[ALL, ...TAB_CATEGORIES]} active={tab} counts={counts} onChange={setTab} />
                <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="date-desc">По дате (сначала новые)</option><option value="date-asc">По дате (сначала старые)</option>
                  <option value="sum-desc">По сумме (больше)</option><option value="sum-asc">По сумме (меньше)</option>
                </select>
              </div>
              {visible.length === 0 ? <p className="empty">Ничего не найдено. Измените поиск или добавьте транзакцию.</p> : (
                <table>
                  <thead><tr>
                    <th><input type="checkbox" checked={selected.length === visible.length} onChange={() => setSelected(selected.length === visible.length ? [] : visible.map((t) => t.id))} /></th>
                    <th>Дата</th><th>Описание</th><th>Категория</th><th>Сумма</th><th>Тип</th><th /></tr></thead>
                  <tbody>
                    {visible.map((t) => (
                      <tr key={t.id} className={selected.includes(t.id) ? 'sel' : ''}>
                        <td><input type="checkbox" checked={selected.includes(t.id)} onChange={() => toggle(t.id)} /></td>
                        <td className="date">{new Date(t.date).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                        <td><span className="who"><DescriptionIcon type={t.type} />{t.title}</span></td>
                        <td><span className="who"><CatIcon category={t.category} size={32} />{t.category}</span></td>
                        <td className={'sum ' + t.type}>{t.type === 'income' ? '+ ' : '- '}{money(t.amount)}</td>
                        <td><span className={'badge ' + t.type}>{t.type === 'income' ? 'Доход' : 'Расход'}</span></td>
                        <td><button className="delete-transaction" title="Удалить транзакцию" aria-label={`Удалить транзакцию «${t.title}»`} onClick={() => deleteTransaction(t.id)}><Trash2 size={18} aria-hidden="true" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </div>
          <div className="right">
            <section className="panel"><h3>Расходы по категориям</h3><ExpensesChart data={chartData} /></section>
            <section className="panel"><BudgetPanel spent={spent} month={monthLabel} /></section>
          </div>
        </div>
      </main>
    </div>
  );
}
