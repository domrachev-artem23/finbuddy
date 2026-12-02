import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { CATEGORIES } from '../data.js';

const empty = { type: 'expense', title: '', category: 'Продукты', amount: '', date: '2026-10-29' };

export default function AddTransactionButton({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError('Укажите название и сумму больше нуля');
      return;
    }
    onAdd({ ...form, id: Date.now(), amount: Number(form.amount), title: form.title.trim() });
    setForm(empty); setError(''); setOpen(false);
  };

  return (
    <>
      <button className="btn-add" onClick={() => setOpen(true)}><Plus size={20} />Добавить транзакцию</button>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
            <h3>Новая транзакция</h3>
            <label>Тип
              <select value={form.type} onChange={set('type')}>
                <option value="expense">Расход</option><option value="income">Доход</option>
              </select>
            </label>
            <label>Название<input value={form.title} onChange={set('title')} /></label>
            <label>Категория
              <select value={form.category} onChange={set('category')}>
                {Object.keys(CATEGORIES).map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>Сумма, ₽<input type="number" min="0" value={form.amount} onChange={set('amount')} /></label>
            <label>Дата<input type="date" value={form.date} onChange={set('date')} /></label>
            {error && <p className="error">{error}</p>}
            <div className="modal-actions">
              <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Отмена</button>
              <button type="submit" className="btn-add">Сохранить</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
