import { CreditCard } from 'lucide-react';
import { formatARS } from '../utils/financeUtils';

export function InstallmentsBoard({ schedule = [], hideAmounts })  {
  const maxTotal = Math.max(...schedule.map((m) => m.total), 1);
  const hasAny = schedule.some((m) => m.total > 0);

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Calendario de cuotas
          </h3>
        </div>
        <span className="text-[11px] font-medium text-slate-400">Próximos 6 meses</span>
      </div>

      {!hasAny ? (
        <p className="mt-3 rounded-2xl bg-slate-50 px-4 py-5 text-center text-xs text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
          No tenés compras en cuotas cargadas. Cuando cargues una, acá vas a ver cuánto ya tenés comprometido cada mes.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {schedule.map((month) => {
            const pct = month.total > 0 ? Math.max(8, (month.total / maxTotal) * 100) : 0;
            return (
              <div key={month.key}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {month.label}
                  </span>
                  <span className={month.total > 0 ? 'font-bold text-amber-700 dark:text-amber-400' : 'text-slate-400'}>
                    {month.total > 0 ? formatARS(month.total, hideAmounts) : 'Libre'}
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {month.items.length > 0 && (
                  <p className="mt-1 text-[11px] text-slate-400">
                    {month.items
                      .map((it) => `${it.title} (${it.quotaNumber}/${it.totalInstallments})`)
                      .join(' · ')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}