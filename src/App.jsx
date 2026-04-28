import React, { useState, useMemo } from 'react';
import { Plus, Wallet } from 'lucide-react';
import { CATEGORY_MAP } from './data/constants';
import { useExpenses } from './hooks/useExpenses';
import { AddExpenseModal } from './components/AddExpenseModal';
import { ExpenseList } from './components/ExpenseList';
import { Charts } from './components/Charts';
import { StatsCards } from './components/StatsCards';
import { MonthNavigator } from './components/MonthNavigator';
import './App.css';

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

export default function App() {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [showModal, setShowModal] = useState(false);
  const [filterCat, setFilterCat] = useState('all');

  const {
    addExpense, deleteExpense,
    getExpensesByMonth, getTotal,
    getCategoryBreakdown, getDailyBreakdown,
  } = useExpenses();

  // Current month data
  const monthExpenses = useMemo(
    () => getExpensesByMonth(viewYear, viewMonth),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [viewYear, viewMonth, getExpensesByMonth]
  );

  // Previous month data for comparison
  const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
  const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
  const prevExpenses = useMemo(
    () => getExpensesByMonth(prevYear, prevMonth),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [prevYear, prevMonth, getExpensesByMonth]
  );

  const total = getTotal(monthExpenses);
  const prevTotal = getTotal(prevExpenses);
  const categoryBreakdown = getCategoryBreakdown(monthExpenses);
  const dailyBreakdown = getDailyBreakdown(monthExpenses);
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);

  // Filtered list
  const filteredExpenses = filterCat === 'all'
    ? monthExpenses
    : monthExpenses.filter(e => e.category === filterCat);

  const handlePrev = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };

  const handleNext = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="app">
      {/* Background decoration */}
      <div className="bg-glow" />

      <div className="layout">
        {/* ── LEFT PANEL ── */}
        <aside className="sidebar">
          {/* Brand */}
          <div className="brand">
            <div className="brand-icon"><Wallet size={20} /></div>
            <div>
              <div className="brand-name">Spendly</div>
              <div className="brand-sub">Expense Tracker</div>
            </div>
          </div>

          {/* Month navigator */}
          <MonthNavigator
            year={viewYear}
            month={viewMonth}
            onPrev={handlePrev}
            onNext={handleNext}
          />

          {/* Stats */}
          <StatsCards
            expenses={monthExpenses}
            total={total}
            prevTotal={prevTotal}
            categoryBreakdown={categoryBreakdown}
          />

          {/* Charts */}
          <Charts
            expenses={monthExpenses}
            categoryBreakdown={categoryBreakdown}
            dailyBreakdown={dailyBreakdown}
            daysInMonth={daysInMonth}
          />
        </aside>

        {/* ── RIGHT PANEL ── */}
        <main className="main">
          {/* Header */}
          <div className="main-header">
            <div>
              <h1 className="main-title">Expenses</h1>
              <p className="main-sub">
                {monthExpenses.length} transaction{monthExpenses.length !== 1 ? 's' : ''} this month
              </p>
            </div>
            <button className="add-btn" onClick={() => setShowModal(true)}>
              <Plus size={18} />
              <span>Add Expense</span>
            </button>
          </div>

          {/* Category filter pills */}
          {monthExpenses.length > 0 && (
            <div className="filter-bar">
              <button
                className={`filter-pill ${filterCat === 'all' ? 'active' : ''}`}
                onClick={() => setFilterCat('all')}
              >
                All
              </button>
              {Object.keys(categoryBreakdown).map(catId => {
                const { icon, label } = CATEGORY_MAP[catId] || {};
                return (
                  <button
                    key={catId}
                    className={`filter-pill ${filterCat === catId ? 'active' : ''}`}
                    onClick={() => setFilterCat(catId)}
                  >
                    {icon} {label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Expense list */}
          <div className="list-wrap">
            <ExpenseList
              expenses={filteredExpenses}
              onDelete={deleteExpense}
            />
          </div>
        </main>
      </div>

      {/* Add modal */}
      {showModal && (
        <AddExpenseModal
          onAdd={addExpense}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
