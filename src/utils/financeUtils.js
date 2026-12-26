export const formatARS = (amount, hide = false) => {
  if (hide) return '••••••';
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

export const getMonthKey = (dateStr) => {
  if (!dateStr) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  return dateStr.slice(0, 7);
};

export const getDaysRemainingInMonth = () => {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  return Math.max(1, lastDay - now.getDate() + 1);
};

export const getMonthLabel = (year, monthIndex) => {
  const date = new Date(year, monthIndex, 1);
  const label = date.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });
  return label.charAt(0).toUpperCase() + label.slice(1);
};

export const getMonthlyExpenseAmount = (expense) => {
  const installments = Number(expense.installments) || 1;
  return (Number(expense.amount) || 0) / installments;
};

export const buildInstallmentsSchedule = (expenses, monthsCount = 6) => {
  const now = new Date();
  const baseYear = now.getFullYear();
  const baseMonth = now.getMonth();

  const schedule = Array.from({ length: monthsCount }, (_, offset) => {
    const targetDate = new Date(baseYear, baseMonth + offset, 1);
    const key = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}`;
    return {
      key,
      label: getMonthLabel(targetDate.getFullYear(), targetDate.getMonth()),
      total: 0,
      items: [],
    };
  });

  expenses.forEach((exp) => {
    const installments = Number(exp.installments) || 1;
    if (installments <= 1) return;

    const [y, m] = exp.date.split('-').map(Number);
    const quota = (Number(exp.amount) || 0) / installments;

    for (let i = 0; i < installments; i++) {
      const qDate = new Date(y, m - 1 + i, 1);
      const qKey = `${qDate.getFullYear()}-${String(qDate.getMonth() + 1).padStart(2, '0')}`;
      const bucket = schedule.find((s) => s.key === qKey);
      if (bucket) {
        bucket.total += quota;
        bucket.items.push({
          id: `${exp.id}-q${i + 1}`,
          title: exp.title,
          quotaNumber: i + 1,
          totalInstallments: installments,
          amount: quota,
        });
      }
    }
  });

  return schedule;
};