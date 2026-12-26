import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { useFinances } from './hooks/useFinances';
import { Header } from './components/Header';
import { OnboardingBanner } from './components/OnboardingBanner';
import { DailyBudgetCard } from './components/DailyBudgetCard';
import { QuickAddModal } from './components/QuickAddModal';
import { AffordabilityModal } from './components/AffordabilityModal';
import { InstallmentsBoard } from './components/InstallmentsBoard';
import { BudgetSliders } from './components/BudgetSliders';
import { MovementList } from './components/MovementList';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [hideAmounts, setHideAmounts] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isSimOpen, setIsSimOpen] = useState(false);

  const {
    data,
    totalIncome,
    totalMonthlySpent,
    daysRemaining,
    dailyBudget,
    installmentsSchedule,
    addIncome,
    deleteIncome,
    addExpense,
    deleteExpense,
    updateSplit,
    updateFixedEstimate,
    skipOnboarding,
    loadDemo,
    exportBackup,
    importBackup,
  } = useFinances();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-200/70 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-3xl px-4 pb-24">
        <Header
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          hideAmounts={hideAmounts}
          onToggleHide={() => setHideAmounts((h) => !h)}
          onExport={exportBackup}
          onImport={importBackup}
        />

        {!data.onboarded && (
          <OnboardingBanner
            onAddIncome={addIncome}
            onSkip={skipOnboarding}
            onLoadDemo={loadDemo}
          />
        )}

        <div className="space-y-4">
          <DailyBudgetCard
            dailyBudget={dailyBudget}
            totalIncome={totalIncome}
            totalMonthlySpent={totalMonthlySpent}
            fixedEstimate={data.fixedEstimate}
            daysRemaining={daysRemaining}
            hideAmounts={hideAmounts}
            onUpdateFixed={updateFixedEstimate}
            onOpenSimulator={() => setIsSimOpen(true)}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <BudgetSliders
              split={data.split}
              totalIncome={totalIncome}
              hideAmounts={hideAmounts}
              onUpdateSplit={updateSplit}
            />
            <InstallmentsBoard
              schedule={installmentsSchedule}
              hideAmounts={hideAmounts}
            />
          </div>

          <MovementList
            incomes={data.incomes}
            expenses={data.expenses}
            hideAmounts={hideAmounts}
            onDeleteIncome={deleteIncome}
            onDeleteExpense={deleteExpense}
          />
        </div>
      </main>

      <button
        type="button"
        onClick={() => setIsQuickAddOpen(true)}
        aria-label="Agregar gasto o ingreso"
        className="fixed right-5 bottom-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/35 transition hover:scale-105 hover:bg-violet-700 active:scale-95"
      >
        <Plus className="h-7 w-7" />
      </button>

      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        onAddExpense={addExpense}
        onAddIncome={addIncome}
      />

      <AffordabilityModal
        isOpen={isSimOpen}
        onClose={() => setIsSimOpen(false)}
        dailyBudget={dailyBudget}
        daysRemaining={daysRemaining}
        hideAmounts={hideAmounts}
      />
    </div>
  );
}