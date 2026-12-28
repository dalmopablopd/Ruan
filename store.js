
const PLAN_PRICE = 149.00;
const STORAGE_KEY = 'apexshocks_demo_state_v1';

const defaultState = {
  currentStoreId: 's1',
  stores: [
    {
      id: 's1',
      storeName: 'ApexShocks Manaus',
      ownerName: 'Carlos Silva',
      ownerEmail: 'carlos@apexmanaus.com.br',
      status: 'active',
      products: [
        { id: 'p1', sku: 'APX-101', name: 'Coilover Clubsport 32-Way', category: 'coilover', vehicleFit: 'Civic Si / Golf GTI / A3', price: 3890, stock: 8 },
        { id: 'p2', sku: 'APX-204', name: 'Gas Sport Monotube', category: 'sport', vehicleFit: 'Corolla / Cruze / Jetta', price: 1590, stock: 14 },
        { id: 'p3', sku: 'APX-309', name: 'Dakar Heavy Duty 4x4', category: 'heavy-duty', vehicleFit: 'Hilux / Ranger / Amarok', price: 2790, stock: 6 }
      ]
    },
    {
      id: 's2',
      storeName: 'TurboSusp SP',
      ownerName: 'Marina Rocha',
      ownerEmail: 'marina@turbosusp.com.br',
      status: 'trial',
      products: [
        { id: 'p4', sku: 'TSP-09', name: 'Kit Amortecedor Street', category: 'sport', vehicleFit: 'Polo GTS / Virtus', price: 1420, stock: 10 }
      ]
    }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatBRL(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(v || 0));
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
});
