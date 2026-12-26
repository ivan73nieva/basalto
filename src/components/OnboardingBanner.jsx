import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

export function OnboardingBanner({ onAddIncome, onSkip, onLoadDemo }) {
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!numeric || numeric <= 0) return;
    onAddIncome({ title: 'Ingreso principal', amount: numeric });
  };

  return (
    <div className="mb-5 rounded-3xl border border-violet-200 bg-white p-6 shadow-sm dark:border-violet-900/60 dark:bg-slate-900">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
        <Sparkles className="h-3.5 w-3.5" />
        Empezá en 10 segundos
      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
        ¿Cuánto ingresó este mes?
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Cargá solo un monto para calcular cuánto podés gastar por día. Después podés sumar más ingresos si cobrás por trabajos sueltos.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <input
          type="number"
          min="0"
          step="100"
          placeholder="Ej: 850000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="flex-1 rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base font-semibold text-slate-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition hover:bg-violet-700"
        >
          Calcular mi día
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium">
        <button
          type="button"
          onClick={onLoadDemo}
          className="text-violet-600 underline-offset-4 hover:underline dark:text-violet-400"
        >
          Probar con un ejemplo cargado
        </button>
        <span className="text-slate-300 dark:text-slate-700">•</span>
        <button
          type="button"
          onClick={onSkip}
          className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
        >
          Saltar por ahora
        </button>
      </div>
    </div>
  );
}