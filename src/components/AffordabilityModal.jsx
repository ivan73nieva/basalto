import { useState } from 'react';
import { X, Calculator, ArrowRight } from 'lucide-react';
import { formatARS } from '../utils/financeUtils';

export function AffordabilityModal({ isOpen, onClose, dailyBudget, daysRemaining, hideAmounts }) {
  const [price, setPrice] = useState('');
  const [installments, setInstallments] = useState(1);

  if (!isOpen) return null;

  const numericPrice = Number(price) || 0;
  const monthlyImpact = numericPrice / installments;
  const dailyImpact = monthlyImpact / daysRemaining;
  const newDailyBudget = dailyBudget - dailyImpact;
  const canAfford = newDailyBudget >= 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-4 backdrop-blur-xs sm:items-center">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              ¿Me lo puedo permitir?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Escribí el precio de lo que querés comprar y mirá cómo queda tu número diario antes de pasar la tarjeta.
        </p>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
              Precio total ($)
            </label>
            <input
              type="number"
              min="0"
              autoFocus
              placeholder="Ej: 120000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-xl font-bold text-slate-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
              Forma de pago
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 3, 6, 12].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setInstallments(q)}
                  className={`rounded-xl py-2 text-xs font-bold transition ${
                    installments === q
                      ? 'bg-violet-600 text-white shadow-sm shadow-violet-600/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {q === 1 ? '1 pago' : `${q} cuotas`}
                </button>
              ))}
            </div>
          </div>

          {numericPrice > 0 && (
            <div
              className={`rounded-2xl border p-4 ${
                canAfford
                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>Impacto este mes ({installments === 1 ? '1 pago' : `1 cuota de ${installments}`})</span>
                <span className="font-bold">{formatARS(monthlyImpact, hideAmounts)}</span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Hoy podés gastar
                  </p>
                  <p className="text-base font-bold text-slate-700 dark:text-slate-200">
                    {formatARS(Math.max(0, dailyBudget), hideAmounts)}
                  </p>
                </div>

                <ArrowRight className="h-4 w-4 text-slate-400" />

                <div className="text-right">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Te quedaría por día
                  </p>
                  <p
                    className={`text-lg font-extrabold ${
                      canAfford
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {formatARS(newDailyBudget, hideAmounts)}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-200">
                {canAfford
                  ? 'Te entra en el presupuesto del mes sin quedarte en rojo.'
                  : 'Ojo: te deja en negativo por día hasta fin de mes.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}