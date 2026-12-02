import { ShoppingBasket, Car, Gamepad2, Heart, ShoppingBag, Briefcase, Laptop, MoreHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data.js';
const ICONS = { 'Продукты': ShoppingBasket, 'Транспорт': Car, 'Развлечения': Gamepad2, 'Здоровье': Heart,
  'Покупки': ShoppingBag, 'Зарплата': Briefcase, 'Доп. доход': Laptop, 'Другое': MoreHorizontal };
export default function CatIcon({ category, size = 38 }) {
  const Icon = ICONS[category] || MoreHorizontal;
  const color = CATEGORIES[category];
  return (
    <span className="cat-icon" style={{ width: size, height: size, background: color + '22', color }}>
      <Icon size={size * 0.52} />
    </span>
  );
}
