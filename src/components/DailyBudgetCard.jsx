import { Calculator, TrendingUp, TrendingDown, CalendarClock, Pencil, Plus } from 'lucide-react';
import { formatARS } from '../utils/financeUtils';

export function DailyBudgetCard({
  dailyBudget,
  availableAfterFixed,
  totalIncome,
  totalMonthlySpent,
  fixedEstimate,
  daysRemaining,
  hideAmounts,
  onUpdateFixed,
  onOpenSimulator,
  onOpenQuickAdd,
}) {
  const hasIncome = totalIncome > 0;
  const isHealthy = dailyBudget > 0;

  const statusColor = !hasIncome
    ? 'text-slate-600 dark:text-slate-300'
    : dailyBudget <= 0
    ? 'text-rose-600 dark:text-rose-400'
    : dailyBudget < 5000
    ? 'text-amber-600 dark:text-amber-400'
    : 'text-emerald-600 dark:text-emerald-400';

  const fixedDisplay = fixedEstimate ? Number(fixedEstimate).toLocaleString('es-AR') : '';

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <CalendarClock className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
            Quedan {daysRemaining} {daysRemaining === 1 ? 'día' : 'días'} del mes
          </span>
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            Hoy podés gastar
          </p>

          {hasIncome ? (
            <>
              <p className={`mt-1 text-4xl font-extrabold tracking-tight transition-all duration-300 sm:text-5xl ${statusColor}`}>
                {formatARS(Math.max(0, dailyBudget), hideAmounts)}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                {isHealthy
                  ? `Te quedan ${formatARS(availableAfterFixed, hideAmounts)} para ${daysRemaining} ${daysRemaining === 1 ? 'día' : 'días'}`
                  : `Te pasaste por ${formatARS(Math.abs(dailyBudget), hideAmounts)} por día.`}
              </p>
            </>
          ) : (
            <p className="mt-2 text-lg font-semibold text-slate-600 dark:text-slate-300">
              Cargá tu ingreso para calcularlo
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickAdd}
            className="hidden items-center gap-2 rounded-2xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-600/25 transition hover:bg-violet-700 sm:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Cargar ingreso / gasto
          </button>

          <button
            type="button"
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-2 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-950"
          >
            <Calculator className="h-4 w-4" />
            ¿Me lo puedo permitir?
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-slate-800">
        <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
            Ingresos del mes
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {formatARS(totalIncome, hideAmounts)}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <TrendingDown className="h-3.5 w-3.5 text-rose-600" />
            Gastado este mes (con cuotas)
          </div>
          <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {formatARS(totalMonthlySpent, hideAmounts)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-800/60">
          <label
            htmlFor="fixedEstimate"
            className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            <span>Gastos fijos (alquiler, luz…)</span>
            <Pencil className="h-3 w-3 shrink-0 text-slate-500 dark:text-slate-400" />
          </label>
          <div className="mt-1 flex items-center gap-1">
            <span className="text-lg font-bold text-slate-500 dark:text-slate-400">$</span>
            <input
              id="fixedEstimate"
              type="text"
              inputMode="numeric"
              value={fixedDisplay}
              placeholder="0"
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '');
                onUpdateFixed(digits ? Number(digits) : 0);
              }}
              className="w-full bg-transparent text-lg font-bold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}