import { Home, ListChecks, PieChart, Target, BarChart3, Tag, FileText, Settings, LogOut } from 'lucide-react';
import Avatar from './Avatar.jsx';
const ICONS = { 'Главная': Home, 'Транзакции': ListChecks, 'Бюджет': PieChart, 'Цели': Target, 'Аналитика': BarChart3,
  'Категории': Tag, 'Отчёты': FileText, 'Настройки': Settings };
export default function Sidebar({ items, active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="logo"><span className="logo-mark"><BarChart3 size={26} /></span>
        <div><b>FinBuddy</b><small>Ваш личный бюджет</small></div></div>
      <nav>
        {items.map((name) => {
          const Icon = ICONS[name];
          return (
            <button key={name} className={name === active ? 'nav-item active' : 'nav-item'} onClick={() => onSelect(name)}>
              <Icon size={22} />{name}
            </button>
          );
        })}
      </nav>
      <div className="side-user"><Avatar size={44} /><div><b>Иван Петров</b><small>Пользователь</small></div><LogOut size={20} /></div>
    </aside>
  );
}
