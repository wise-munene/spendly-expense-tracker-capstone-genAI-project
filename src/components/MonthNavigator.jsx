import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MONTHS } from '../data/constants';

export const MonthNavigator = ({ year, month, onPrev, onNext }) => {
  const now = new Date();
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  return (
    <div style={styles.container}>
      <button style={styles.btn} onClick={onPrev}>
        <ChevronLeft size={18} />
      </button>

      <div style={styles.center}>
        <span style={styles.month}>{MONTHS[month]}</span>
        <span style={styles.year}>{year}</span>
      </div>

      <button
        style={{ ...styles.btn, opacity: isCurrentMonth ? 0.3 : 1, cursor: isCurrentMonth ? 'default' : 'pointer' }}
        onClick={isCurrentMonth ? undefined : onNext}
        disabled={isCurrentMonth}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '12px 16px',
  },
  btn: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-2)',
    cursor: 'pointer', padding: '8px', display: 'flex', alignItems: 'center',
    transition: 'var(--transition)',
  },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  month: { fontSize: '18px', fontWeight: 800, color: 'var(--text)' },
  year: { fontSize: '12px', fontWeight: 500, color: 'var(--text-3)', fontFamily: 'var(--font-mono)' },
};
