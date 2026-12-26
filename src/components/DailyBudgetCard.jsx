import { Calculator, TrendingUp, TrendingDown, CalendarClock } from 'lucide-react';
import { formatARS } from '../utils/financeUtils';

export function DailyBudgetCard({
  dailyBudget,
  totalIncome,
  totalMonthlySpent,
  fixedEstimate,
  daysRemaining,
  hideAmounts,
  onUpdateFixed,
  onOpenSimulator,
}) {
  const isHealthy = dailyBudget > 0;
  const statusColor =
    dailyBudget <= 0
      ? 'text-rose-600 dark:text-rose-400'
      : dailyBudget < 5000
      ? 'text-amber-600 dark:text-amber-400'
      : 'text-emerald-600 dark:text-emerald-400';

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <CalendarClock className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            Quedan {daysRemaining} {daysRemaining === 1 ? 'día' : 'días'} del mes
          </span>
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            Hoy podés gastar
          </p>
          <p className={`mt-1 text-4xl font-extrabold tracking-tight transition-all duration-300 sm:text-5xl ${statusColor}`}>
            {formatARS(Math.max(0, dailyBudget), hideAmounts)}
          </p>
          {!isHealthy && totalIncome > 0 && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              Te pasaste por {formatARS(Math.abs(dailyBudget), hideAmounts)} por día.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenSimulator}
          className="inline-flex items-center gap-2 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-950"
        >
          <Calculator className="h-4 w-4" />
          ¿Me lo puedo permitir?
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-slate-800">
        <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
            Ingresos del mes
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {formatARS(totalIncome, hideAmounts)}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <TrendingDown className="h-3.5 w-3.5 text-rose-600" />
            Gastos + cuota del mes
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {formatARS(totalMonthlySpent, hideAmounts)}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
          <label
            htmlFor="fixedEstimate"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            Fijos estimados (alquiler, luz...)
          </label>
          <input
            id="fixedEstimate"
            type="number"
            min="0"
            value={fixedEstimate || ''}
            placeholder="0"
            onChange={(e) => onUpdateFixed(e.target.value)}
            className="mt-1 w-full bg-transparent text-lg font-bold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
        </div>
      </div>
    </section>
  );
}