import { Search, Calendar } from 'lucide-react';
export default function SearchBar({ query, onQuery, month, onMonth }) {
  return (
    <div className="searchbar">
      <label className="field grow"><Search size={20} />
        <input type="search" value={query} onChange={(e) => onQuery(e.target.value)}
          placeholder="Поиск по транзакциям, категориям, магазинам..." /></label>
      <label className="field"><Calendar size={20} />
        <input type="month" value={month} onChange={(e) => onMonth(e.target.value)} aria-label="Месяц" /></label>
    </div>
  );
}
