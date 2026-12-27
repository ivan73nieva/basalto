import { useEffect, useState, useMemo } from 'react';
import { DEFAULT_SPLIT, createDemoData } from '../constants/config';
import {
  getDaysRemainingInMonth,
  getMonthlyExpenseAmount,
  buildInstallmentsSchedule,
} from '../utils/financeUtils';

const STORAGE_KEY = 'basalto_finances_v1';

const EMPTY_STATE = {
  onboarded: false,
  split: DEFAULT_SPLIT,
  fixedEstimate: 0,
  incomes: [],
  expenses: [],
};

export function useFinances() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...EMPTY_STATE, ...JSON.parse(saved) } : EMPTY_STATE;
    } catch {
      return EMPTY_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error('Error guardando datos de Basalto:', err);
    }
  }, [data]);

  const totalIncome = useMemo(
    () => data.incomes.reduce((acc, inc) => acc + (Number(inc.amount) || 0), 0),
    [data.incomes]
  );

  const totalMonthlySpent = useMemo(
    () => data.expenses.reduce((acc, exp) => acc + getMonthlyExpenseAmount(exp), 0),
    [data.expenses]
  );

  const daysRemaining = getDaysRemainingInMonth();

  const availableAfterFixed =
    totalIncome - (Number(data.fixedEstimate) || 0) - totalMonthlySpent;
  const dailyBudget = availableAfterFixed / daysRemaining;

  const installmentsSchedule = useMemo(
    () => buildInstallmentsSchedule(data.expenses, 6),
    [data.expenses]
  );

  const completeOnboarding = (initialIncome, fixedEstimate = 0) => {
    const today = new Date().toISOString().slice(0, 10);
    const numericIncome = Number(initialIncome) || 0;
    setData((prev) => ({
      ...prev,
      onboarded: true,
      fixedEstimate: Number(fixedEstimate) || 0,
      incomes:
        numericIncome > 0
          ? [
              {
                id: crypto.randomUUID(),
                title: 'Ingreso principal',
                amount: numericIncome,
                date: today,
              },
            ]
          : prev.incomes,
    }));
  };

  const skipOnboarding = () => {
    setData((prev) => ({ ...prev, onboarded: true }));
  };

  const loadDemo = () => {
    setData(createDemoData());
  };

  const addIncome = ({ title, amount, date }) => {
    setData((prev) => ({
      ...prev,
      onboarded: true,
      incomes: [
        {
          id: crypto.randomUUID(),
          title: title.trim() || 'Ingreso',
          amount: Number(amount) || 0,
          date: date || new Date().toISOString().slice(0, 10),
        },
        ...prev.incomes,
      ],
    }));
  };

  const deleteIncome = (id) => {
    setData((prev) => ({
      ...prev,
      incomes: prev.incomes.filter((i) => i.id !== id),
    }));
  };

  const addExpense = ({ title, amount, category, paymentMethod, installments, date }) => {
    setData((prev) => ({
      ...prev,
      onboarded: true,
      expenses: [
        {
          id: crypto.randomUUID(),
          title: title.trim() || 'Gasto',
          amount: Number(amount) || 0,
          category: category || 'otros',
          paymentMethod: paymentMethod || 'billetera',
          installments: Math.max(1, Number(installments) || 1),
          date: date || new Date().toISOString().slice(0, 10),
        },
        ...prev.expenses,
      ],
    }));
  };

  const deleteExpense = (id) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  const updateSplit = (split) => {
    setData((prev) => ({ ...prev, split }));
  };

  const updateFixedEstimate = (value) => {
    setData((prev) => ({
      ...prev,
      fixedEstimate: Math.max(0, Number(value) || 0),
    }));
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `basalto-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed && Array.isArray(parsed.expenses) && Array.isArray(parsed.incomes)) {
          setData({ ...EMPTY_STATE, ...parsed, onboarded: true });
        }
      } catch {
        alert('El archivo no es un backup válido de Basalto.');
      }
    };
    reader.readAsText(file);
  };

  const resetAll = () => {
    setData(EMPTY_STATE);
  };

  const goToStart = () => {
  setData((prev) => ({ ...prev, onboarded: false }));
};

const exportCSV = () => {
    const header = ['Fecha', 'Tipo', 'Descripcion', 'Categoria', 'Medio de pago', 'Cuotas', 'Monto total', 'Impacto mensual'];
    const rows = [
      ...data.incomes.map((i) => [
        i.date,
        'Ingreso',
        `"${(i.title || '').replace(/"/g, '""')}"`,
        '-',
        '-',
        1,
        i.amount,
        i.amount,
      ]),
      ...data.expenses.map((e) => [
        e.date,
        'Gasto',
        `"${(e.title || '').replace(/"/g, '""')}"`,
        e.category || 'otros',
        e.paymentMethod || '-',
        e.installments || 1,
        e.amount,
        Math.round(getMonthlyExpenseAmount(e)),
      ]),
    ].sort((a, b) => (b[0] || '').localeCompare(a[0] || ''));

    // BOM (\uFEFF) para que Excel en español reconozca tildes y ñ
    const csvContent = '\uFEFF' + [header.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `basalto-movimientos-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    data,
    totalIncome,
    totalMonthlySpent,
    daysRemaining,
    availableAfterFixed,
    dailyBudget,
    installmentsSchedule,
    completeOnboarding,
    addIncome,
    deleteIncome,
    addExpense,
    deleteExpense,
    updateSplit,
    updateFixedEstimate,
    skipOnboarding,
    goToStart,
    loadDemo,
    resetAll,
    exportBackup,
    exportCSV,
    importBackup,
  };
}