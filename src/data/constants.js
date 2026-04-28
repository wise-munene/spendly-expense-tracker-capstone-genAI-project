export const CATEGORIES = [
  { id: 'food', label: 'Food & Dining', color: '#ff9f5c', icon: '🍜' },
  { id: 'transport', label: 'Transport', color: '#5c9fff', icon: '🚌' },
  { id: 'shopping', label: 'Shopping', color: '#ff5cb4', icon: '🛍️' },
  { id: 'entertainment', label: 'Entertainment', color: '#b45cff', icon: '🎬' },
  { id: 'health', label: 'Health', color: '#5cffd4', icon: '💊' },
  { id: 'utilities', label: 'Utilities', color: '#c8f135', icon: '⚡' },
  { id: 'education', label: 'Education', color: '#ff5c5c', icon: '📚' },
  { id: 'other', label: 'Other', color: '#888888', icon: '📦' },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map(c => [c.id, c])
);

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const SAMPLE_EXPENSES = [
  {
    id: '1',
    name: 'Lunch at Java House',
    amount: 850,
    category: 'food',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 3).toISOString().split('T')[0],
    note: 'Team lunch'
  },
  {
    id: '2',
    name: 'Uber to CBD',
    amount: 320,
    category: 'transport',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 5).toISOString().split('T')[0],
    note: ''
  },
  {
    id: '3',
    name: 'Groceries - Naivas',
    amount: 2400,
    category: 'food',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 7).toISOString().split('T')[0],
    note: 'Weekly groceries'
  },
  {
    id: '4',
    name: 'Netflix Subscription',
    amount: 1100,
    category: 'entertainment',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 8).toISOString().split('T')[0],
    note: ''
  },
  {
    id: '5',
    name: 'New Sneakers',
    amount: 4500,
    category: 'shopping',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 10).toISOString().split('T')[0],
    note: 'Needed for gym'
  },
  {
    id: '6',
    name: 'Safaricom Airtime',
    amount: 500,
    category: 'utilities',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 12).toISOString().split('T')[0],
    note: ''
  },
  {
    id: '7',
    name: 'Pharmacy',
    amount: 780,
    category: 'health',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 14).toISOString().split('T')[0],
    note: 'Cold medicine'
  },
  {
    id: '8',
    name: 'Moringa School Fee',
    amount: 15000,
    category: 'education',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    note: 'Monthly installment'
  },
];
