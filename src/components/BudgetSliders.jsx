import { SlidersHorizontal } from 'lucide-react';
import { formatARS } from '../utils/financeUtils';

export function BudgetSliders({ split, totalIncome, hideAmounts, onUpdateSplit }) {
  const handleChange = (key, newVal) => {
    const val = Math.max(0, Math.min(100, Number(newVal)));
    const remaining = 100 - val;

    const otherKeys = ['necesidades', 'gustos', 'ahorro'].filter((k) => k !== key);
    const otherSum = split[otherKeys[0]] + split[otherKeys[1]];

    let next = { ...split, [key]: val };
    if (otherSum === 0) {
      next[otherKeys[0]] = Math.floor(remaining / 2);
      next[otherKeys[1]] = remaining - next[otherKeys[0]];
    } else {
      next[otherKeys[0]] = Math.round((split[otherKeys[0]] / otherSum) * remaining);
      next[otherKeys[1]] = remaining - next[otherKeys[0]];
    }
    onUpdateSplit(next);
  };

  const items = [
    { key: 'necesidades', label: 'Necesidades', color: 'accent-violet-600' },
    { key: 'gustos', label: 'Gustos', color: 'accent-amber-500' },
    { key: 'ahorro', label: 'Ahorro', color: 'accent-emerald-600' },
  ];

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Tu reparto ({split.necesidades}/{split.gustos}/{split.ahorro})
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Ajustable</span>
      </div>

      <div className="mt-4 space-y-4">
        {items.map(({ key, label, color }) => (
          <div key={key}>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {label} · {split[key]}%
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatARS((totalIncome * split[key]) / 100, hideAmounts)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={split[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              className={`mt-2 h-2 w-full cursor-pointer rounded-full bg-slate-200 dark:bg-slate-700 ${color}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}