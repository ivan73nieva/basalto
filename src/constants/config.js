export const CATEGORIES = [
  { id: 'supermercado', label: 'Supermercado', group: 'necesidades' },
  { id: 'nafta', label: 'Nafta / Transporte', group: 'necesidades' },
  { id: 'servicios', label: 'Servicios / Fijos', group: 'necesidades' },
  { id: 'farmacia', label: 'Salud / Farmacia', group: 'necesidades' },
  { id: 'cafe', label: 'Café / Delivery', group: 'gustos' },
  { id: 'salidas', label: 'Salidas', group: 'gustos' },
  { id: 'gym', label: 'Gym / Deporte', group: 'gustos' },
  { id: 'compras', label: 'Compras / Ropa', group: 'gustos' },
  { id: 'ahorro', label: 'Ahorro', group: 'ahorro' },
  { id: 'otros', label: 'Otros', group: 'gustos' },
];

export const QUICK_PRESETS = [
  { label: 'Super', category: 'supermercado' },
  { label: 'Nafta', category: 'nafta' },
  { label: 'Café', category: 'cafe' },
  { label: 'Gym', category: 'gym' },
  { label: 'Delivery', category: 'cafe' },
  { label: 'Salidas', category: 'salidas' },
];

export const PAYMENT_METHODS = [
  { id: 'billetera', label: 'Billetera virtual' },
  { id: 'debito', label: 'Débito' },
  { id: 'efectivo', label: 'Efectivo' },
  { id: 'credito', label: 'Tarjeta de crédito' },
];

export const DEFAULT_SPLIT = { necesidades: 50, gustos: 30, ahorro: 20 };

export const createDemoData = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const today = `${yyyy}-${mm}-${String(now.getDate()).padStart(2, '0')}`;

  return {
    onboarded: true,
    split: { necesidades: 60, gustos: 25, ahorro: 15 },
    fixedEstimate: 280000,
    incomes: [
      { id: 'inc-1', title: 'Sueldo principal', amount: 850000, date: today },
      { id: 'inc-2', title: 'Trabajo freelance', amount: 150000, date: today },
    ],
    expenses: [
      { id: 'exp-1', title: 'Supermercado semanal', amount: 68500, category: 'supermercado', paymentMethod: 'billetera', installments: 1, date: today },
      { id: 'exp-2', title: 'Nafta', amount: 35000, category: 'nafta', paymentMethod: 'debito', installments: 1, date: today },
      { id: 'exp-3', title: 'Zapatillas running', amount: 120000, category: 'compras', paymentMethod: 'credito', installments: 6, date: today },
      { id: 'exp-4', title: 'Café y medialunas', amount: 6200, category: 'cafe', paymentMethod: 'efectivo', installments: 1, date: today },
      { id: 'exp-5', title: 'Auriculares', amount: 90000, category: 'compras', paymentMethod: 'credito', installments: 3, date: today },
    ],
  };
};