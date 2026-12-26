import { Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { formatARS, getMonthlyExpenseAmount } from '../utils/financeUtils';
import { CATEGORIES, PAYMENT_METHODS } from '../constants/config';

export function MovementList({
  incomes,
  expenses,
  hideAmounts,
  onDeleteIncome,
  onDeleteExpense,
}) {
  const combined = [
    ...incomes.map((i) => ({ ...i, _type: 'income' })),
    ...expenses.map((e) => ({ ...e, _type: 'expense' })),
  ].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Movimientos
        </h3>
        <span className="text-xs text-slate-400">{combined.length} registros</span>
      </div>

      {combined.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-8 text-center text-xs text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
          Todavía no hay movimientos. Tocá el botón violeta <strong>+</strong> para cargar tu primer gasto o ingreso.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {combined.map((item) => {
            const isIncome = item._type === 'income';
            const catLabel = CATEGORIES.find((c) => c.id === item.category)?.label;
            const pmLabel = PAYMENT_METHODS.find((p) => p.id === item.paymentMethod)?.label;
            const monthlyAmt = isIncome ? item.amount : getMonthlyExpenseAmount(item);

            return (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isIncome
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400'
                    }`}
                  >
                    {isIncome ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {isIncome
                        ? `Ingreso · ${item.date}`
                        : `${catLabel || 'Otros'} · ${pmLabel || ''}${
                            item.installments > 1 ? ` · ${item.installments} cuotas` : ''
                          }`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <p
                      className={`text-sm font-bold ${
                        isIncome
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {isIncome ? '+' : '-'}
                      {formatARS(monthlyAmt, hideAmounts)}
                    </p>
                    {!isIncome && item.installments > 1 && (
                      <p className="text-[10px] text-slate-400">
                        Total {formatARS(item.amount, hideAmounts)}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => (isIncome ? onDeleteIncome(item.id) : onDeleteExpense(item.id))}
                    title="Eliminar"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}