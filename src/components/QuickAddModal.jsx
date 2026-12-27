import { useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, QUICK_PRESETS, PAYMENT_METHODS } from '../constants/config';

const formatInput = (val) => {
  const digits = String(val).replace(/\D/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString('es-AR');
};

export function QuickAddModal({ isOpen, onClose, onAddExpense, onAddIncome }) {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('supermercado');
  const [paymentMethod, setPaymentMethod] = useState('billetera');
  const [isInstallments, setIsInstallments] = useState(false);
  const [installments, setInstallments] = useState(3);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const numeric = Number(String(amount).replace(/\D/g, ''));
    if (!numeric || numeric <= 0) return;

    if (type === 'income') {
      onAddIncome({ title: title || 'Ingreso extra', amount: numeric });
    } else {
      onAddExpense({
        title: title || CATEGORIES.find((c) => c.id === category)?.label || 'Gasto',
        amount: numeric,
        category,
        paymentMethod,
        installments: isInstallments ? Number(installments) : 1,
      });
    }

    setTitle('');
    setAmount('');
    setIsInstallments(false);
    setInstallments(3);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-4 backdrop-blur-xs sm:items-center">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Carga rápida
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`rounded-xl py-2 text-sm font-semibold transition ${
              type === 'expense'
                ? 'bg-white text-violet-700 shadow-xs dark:bg-slate-900 dark:text-violet-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Gasto
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`rounded-xl py-2 text-sm font-semibold transition ${
              type === 'income'
                ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Ingreso
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {type === 'expense' && (
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setTitle(preset.label);
                    setCategory(preset.category);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    title === preset.label
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Monto ($)
            </label>
            <div className="flex items-center gap-1.5 rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus-within:border-violet-600 focus-within:ring-2 focus-within:ring-violet-600/20 dark:border-slate-700 dark:bg-slate-800">
              <span className="text-xl font-bold text-slate-500 dark:text-slate-400">$</span>
              <input
                type="text"
                inputMode="numeric"
                required
                autoFocus
                placeholder="Ej: 15.000"
                value={amount}
                onChange={(e) => setAmount(formatInput(e.target.value))}
                className="w-full bg-transparent text-xl font-bold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Descripción (opcional)
            </label>
            <input
              type="text"
              placeholder={type === 'income' ? 'Ej: Trabajo freelance, sueldo...' : 'Ej: Supermercado, café...'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {type === 'expense' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Categoría
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Medio de pago
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm.id} value={pm.id}>
                        {pm.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800/60">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  ¿Es en cuotas?
                </span>
                <div className="flex items-center gap-2">
                  {isInstallments && (
                    <select
                      value={installments}
                      onChange={(e) => setInstallments(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                    >
                      {[2, 3, 6, 9, 12, 18].map((n) => (
                        <option key={n} value={n}>
                          {n} cuotas
                        </option>
                      ))}
                    </select>
                  )}
                  <input
                    type="checkbox"
                    checked={isInstallments}
                    onChange={(e) => {
                      setIsInstallments(e.target.checked);
                      if (e.target.checked) setPaymentMethod('credito');
                    }}
                    className="h-4 w-4 accent-violet-600"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-violet-600 py-3 text-sm font-bold text-white shadow-md shadow-violet-600/25 transition hover:bg-violet-700"
          >
            {type === 'income' ? 'Sumar ingreso' : 'Guardar gasto'}
          </button>
        </form>
      </div>
    </div>
  );
}