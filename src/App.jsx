import { useState, useEffect, useRef } from 'react';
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
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const {
    data,
    totalIncome,
    totalMonthlySpent,
    daysRemaining,
    availableAfterFixed,
    dailyBudget,
    installmentsSchedule,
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
  } = useFinances();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const showToast = (message, onUndo) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, onUndo });
    toastTimer.current = setTimeout(() => setToast(null), 5000);
  };

  const handleAddIncome = (payload) => {
    addIncome(payload);
    showToast('Ingreso guardado');
  };

  const handleAddExpense = (payload) => {
    addExpense(payload);
    showToast('Gasto guardado');
  };

  const handleDeleteIncome = (id) => {
    const item = data.incomes.find((i) => i.id === id);
    deleteIncome(id);
    if (item) {
      showToast('Ingreso eliminado', () => addIncome(item));
    }
  };

  const handleDeleteExpense = (id) => {
    const item = data.expenses.find((e) => e.id === id);
    deleteExpense(id);
    if (item) {
      showToast('Gasto eliminado', () => addExpense(item));
    }
  };

  const hasData = data.incomes.length > 0 || data.expenses.length > 0;

  return (
    <div className="min-h-screen bg-slate-200/70 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <main className="mx-auto max-w-3xl px-4 pb-28 sm:pb-16">
        <Header
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          hideAmounts={hideAmounts}
          onToggleHide={() => setHideAmounts((h) => !h)}
          onExport={exportBackup}
          onExportCSV={exportCSV}
          onImport={importBackup}
          onReset={resetAll}
          onGoHome={() => {
            setIsQuickAddOpen(false);
            setIsSimOpen(false);
            goToStart();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {!data.onboarded ? (
          <OnboardingBanner
            onAddIncome={handleAddIncome}
            onSkip={skipOnboarding}
            onLoadDemo={loadDemo}
          />
        ) : (
          <div className="space-y-4">
            <DailyBudgetCard
              dailyBudget={dailyBudget}
              availableAfterFixed={availableAfterFixed}
              totalIncome={totalIncome}
              totalMonthlySpent={totalMonthlySpent}
              fixedEstimate={data.fixedEstimate}
              daysRemaining={daysRemaining}
              hideAmounts={hideAmounts}
              onUpdateFixed={updateFixedEstimate}
              onOpenSimulator={() => setIsSimOpen(true)}
              onOpenQuickAdd={() => setIsQuickAddOpen(true)}
            />

            {hasData && (
              <>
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
                  onDeleteIncome={handleDeleteIncome}
                  onDeleteExpense={handleDeleteExpense}
                />
              </>
            )}
          </div>
        )}
      </main>

      {toast && (
        <div className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg sm:bottom-6 dark:bg-slate-800">
          <span>{toast.message}</span>
          {toast.onUndo && (
            <button
              type="button"
              onClick={() => {
                toast.onUndo();
                setToast(null);
              }}
              className="font-bold text-violet-400 hover:underline"
            >
              Deshacer
            </button>
          )}
        </div>
      )}

      {data.onboarded && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/90 p-3 backdrop-blur-md sm:hidden dark:border-slate-800 dark:bg-slate-900/90">
          <button
            type="button"
            onClick={() => setIsQuickAddOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 py-3.5 text-sm font-bold text-white shadow-md shadow-violet-600/25 active:scale-[0.99]"
          >
            <Plus className="h-5 w-5" />
            Cargar ingreso / gasto
          </button>
        </div>
      )}

      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        onAddExpense={handleAddExpense}
        onAddIncome={handleAddIncome}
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